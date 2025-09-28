import { PrismaClient, Prisma } from "@prisma/client";
import { Request, Response } from "express";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();


export const updateRequestStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { trackingId } = req.params;
    const { status, updatedById } = req.body;

    const existingRequest = await prisma.request.findUnique({ where: { trackingId } });
    if (!existingRequest) {
      res.status(404).json({ message: "Request not found" });
      return;
    }

    const newLog = await prisma.requestStatusLog.create({
      data: {
        requestId: existingRequest.id,
        status,
        updatedById,
      },
      include: { updatedBy: true },
    });

    const updatedRequest = {
      ...existingRequest,
      latestLog: newLog,
    };

    res.status(200).json({
      message: "Request updated successfully",
      request: updatedRequest,
    });
  } catch (error) {
    console.error("Error updating request:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const createStudentRequest = async (req: Request, res: Response): Promise<void> => {
  const { id, student_name, request_type, user_id } = req.body;

  try {
    const count = await prisma.request.count({ where: { requestType: request_type } });
    const typeCode = request_type.toUpperCase().replace(/\s/g, '').slice(0, 3);
    const paddedNumber = String(count + 1).padStart(5, '0');
    const trackingId = `${typeCode}-${paddedNumber}`;
    

    const createRequest = await prisma.request.create({
      data: {
        id,
        trackingId,
        studentName: student_name,
        requestType: request_type,
        statusLogs: {
          create: [
            {
              status: "RECEIVED",
              updatedById: user_id,
            },
          ],
        },
      },
      include: { statusLogs: true },
    });

    res.status(201).json(createRequest);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to create a request." });
  }
};


export const getRequestByTrackingId = async (req: Request, res: Response): Promise<void> => {
  const { trackingId } = req.params;

  try {
    const request = await prisma.request.findUnique({
      where: { trackingId: trackingId },
      include: {
        statusLogs: {
          include: {
            updatedBy: true, 
          },
          orderBy: {
            updatedAt: "asc",
          },
        },
      },
    });

    if (!request) {
      res.status(404).json({ message: "Request not found" });
      return;
    }

    res.json(request);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch request details." });
  }
};

export const getAllRequestsWithLatestStatus = async (
  req: Request,
  res: Response
): Promise<void> => {


  const search = req.query.search?.toString();

  try {
    const requests = await prisma.request.findMany({
      include: {
        statusLogs: {
          include: {
            updatedBy: true, 
          },
          orderBy: {
            updatedAt: "desc", 
          },
        },
      },
      where: search
        ? {
            OR: [
              { trackingId: { contains: search, mode: "insensitive" } },
              { studentName: { contains: search, mode: "insensitive" } },
            ],
          }
        : undefined, 
      orderBy: {
        createdAt: "desc", 
      },
    });

    // 2️⃣ Map to include only the latest status log
    const formattedRequests = requests.map((request: typeof requests[number]) => ({
      id: request.id,
      trackingId: request.trackingId,
      studentName: request.studentName,
      requestType: request.requestType,
      email: request.email,
      createdAt: request.createdAt,
      latestLog: request.statusLogs[0] || null,
    }));

    res.status(200).json(formattedRequests);
  } catch (error) {
    console.error("Error fetching all requests:", error);
    res.status(500).json({ message: "Failed to fetch requests." });
  }
};

export const updateRequestDetails = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { studentName, email } = req.body;

    if (!studentName) {
      res.status(400).json({ message: "Student is required." });
      return;
    }

    // Update only studentName and email
    const updatedRequestDetails = await prisma.request.update({
      where: { id },
      data: {
        studentName,
        email,
      },
    });

    res.status(200).json({
      message: "Request details updated successfully.",
      updatedRequestDetails,
    });
  } catch (error) {
    console.error("Error updating request details:", error);
    res.status(500).json({ message: "Failed to update request details." });
  }
};

export const deleteRequest = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;

    const requestExist = await prisma.request.findUnique({
      where: { id: id },
    });

    if(!requestExist) {
      res.status(404).json({ message: "Request not found!"});
      return;
    }


    await prisma.requestStatusLog.deleteMany({
      where: { requestId: id },
    });

    const deleteRequest = await prisma.request.delete({
      where: { id: id}
    });

  
    res.status(200).json({
      message: 'Request Deleted Successfully.',
      deleteRequest
    });
  } catch(error) {
    console.log("Error Deleting Request", error);
    res.status(500).json({ error: 'Internal server error while deleting request.' });
  }
}


export const getAllNonAdminUsers = async (req: Request, res: Response): Promise<void> => {
  const search = req.query.search?.toString();

  try {
    const users = await prisma.user.findMany({
      where: {
        role: {
          not: "SUPER_ADMIN",
        },
        ...(search && {
          OR: [
            { username: { contains: search, mode: "insensitive" } },
            { fullName: { contains: search, mode: "insensitive" } },
            { firstName: { contains: search, mode: "insensitive" } },
            { lastName: { contains: search, mode: "insensitive" } },
          ],
        }),
      },
      select: {
        id: true,
        username: true,
        fullName: true,
        firstName: true,
        lastName: true,
        office: true,
        role: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: "Failed to fetch users." });
  }
};


// --------------------------------------


export const createUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {

    const { id, username, fullName, firstName, lastName, office, password } = req.body;

    if (!username || !fullName || !office || !password) {
      res.status(400).json({ message: "All fields are required" });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        id,
        username,
        firstName,
        lastName,
        fullName,
        office,
        role: "STAFF",
        passwordHash: hashedPassword,
      },
    });

    res.status(201).json({
      message: "User created successfully",
      user: {
        id: user.id,
        username: user.username,
        fullName: user.fullName,
        office: user.office,
        role: user.role,
        createdAt: user.createdAt,
      },
    });
  } catch (error: any) {
    console.error("Error creating user:", error);

    if (error.code === "P2002") {
      res.status(409).json({ message: "Username already exists" });
      return;
    }

    res.status(500).json({ message: "Failed to create user" });
  }
};


export const updateUserDetails = async (
  req: Request,
  res: Response
): Promise<void> => {

  try {
    const { id } = req.params;

    const { firstName, lastName, office } = req.body;

    if (!firstName || !lastName || !office) {
      res.status(400).json({ message: "All fields are required" });
      return;
    }

    const updateUser = await prisma.user.update({
      where: { id },
      data: {
        firstName: firstName,
        lastName: lastName,
        office: office,
        fullName: `${firstName} ${lastName}`,
      }
    });
    res.status(200).json({
      message: "User details updated successfully.",
      updateUser,
    })

  } catch (error) {
    console.error("Error updating user details:", error);
    res.status(500).json({ message: "Failed to update user details." });
  }
}



export const resetPassword = async(
  req: Request, 
  res: Response
): Promise<void> => {

  const { id } = req.params;

  try{

    const userExists = await prisma.user.findUnique({
      where: {id: id},
    });

    if(!userExists) {
      res.status(404).json({
        error: `User with ID ${id} not found. Ensure it exists.`
      });
      return;
    }

    const hashedPassword = await bcrypt.hash("staff123", 10);
    
    const reset = await prisma.$transaction(async(tx: Prisma.TransactionClient) => {
      
      const user = await tx.user.update({
        where: { id: id },
        data: {
          passwordHash: hashedPassword,
        }
      });

      return user;
    });


    res.status(200).json(reset);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error while resetting password.' });
  }

}



