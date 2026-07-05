// This creates one reusable DB connection.

import { PrismaClient } from "../generated/prisma";

const prisma = new PrismaClient();

export default prisma;