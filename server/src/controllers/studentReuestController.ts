import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();


export const getStudentRequest = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { trackingId } = req.params;

  try {
    const studentRequest = await prisma.request.findFirst({
      where: { trackingId },
      include: {
        statusLogs: {
          orderBy: { updatedAt: "desc" }, 
          take: 1,
          include: {
            updatedBy: true, 
          },
        },
      },
    });

    if (!studentRequest) {
      res.status(404).json({ message: "Request not found" });
      return;
    }


    const latestLog = studentRequest.statusLogs[0] || null;

    res.json({
      ...studentRequest,
      latestLog,
      statusLogs: undefined, 
    });
  } catch (error) {
    console.error("Error retrieving request:", error);
    res.status(500).json({ message: "Error retrieving request" });
  }
};

export const getStudentRequestData = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { trackingId } = req.params;

  try {
    const studentRequest = await prisma.request.findFirst({
      where: { trackingId },
      include: {
        statusLogs: {
          orderBy: { updatedAt: "desc" },
          include: {
            updatedBy: true,
          },
        },
      },
    });

    if (!studentRequest) {
      res.status(404).json({ message: "Request not found" });
      return;
    }

    const latestLog = studentRequest.statusLogs[0] || null;

    res.json({
      id: studentRequest.id,
      studentName: studentRequest.studentName,
      requestType: studentRequest.requestType,
      current_status: latestLog?.status || "Received",
      created_at: studentRequest.createdAt,
      updated_at: latestLog?.updatedAt || studentRequest.createdAt,
      statusLogs: studentRequest.statusLogs, 
    });
  } catch (error) {
    console.error("Error retrieving request:", error);
    res.status(500).json({ message: "Error retrieving request" });
  }
};

