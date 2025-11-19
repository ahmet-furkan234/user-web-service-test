import { Prisma } from "@prisma/client";
import { Router, type Request, type Response } from "express";
import { UserService } from "../services/user.service.js";
import { UserRepository } from "../repositories/user.repository.js";

const userRepository = new UserRepository();
const userService = new UserService(userRepository);

export const userRouter = Router();

userRouter.get("/", async (_req: Request, res: Response) => {
  try {
    const users = await userService.getUsers();
    res.json(users);
  } catch (err) {
    handleError(res, err);
  }
});

userRouter.get("/:id", async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ message: "Invalid id" });
    }
    const user = await userService.getUserById(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  } catch (err) {
    handleError(res, err);
  }
});

userRouter.post("/", async (req: Request, res: Response) => {
  try {
    const { name, email, phone } = req.body;
    if (!name || !email || !phone) {
      return res
        .status(400)
        .json({ message: "name, email and phone are required" });
    }
    const created = await userService.createUser({ name, email, phone });
    res.status(201).json(created);
  } catch (err) {
    handleError(res, err);
  }
});

userRouter.put("/:id", async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ message: "Invalid id" });
    }
    const updated = await userService.updateUser(id, req.body);
    if (!updated) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(updated);
  } catch (err) {
    handleError(res, err);
  }
});

userRouter.delete("/:id", async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ message: "Invalid id" });
    }
    const deleted = await userService.deleteUser(id);
    if (!deleted) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(204).send();
  } catch (err) {
    handleError(res, err);
  }
});

function handleError(res: Response, err: unknown) {
  if (
    err instanceof Prisma.PrismaClientKnownRequestError &&
    err.code === "P2002"
  ) {
    return res.status(409).json({ message: "Email already exists" });
  }
  console.error(err);
  return res.status(500).json({ message: "Unexpected error" });
}
