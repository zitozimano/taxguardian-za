import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export class EntityService {
  async createEntity(data: Record<string, any>) {
    return prisma.entity.create({
      data: {
        ...data,
        created_at: new Date(),
        updated_at: new Date(),
      } as any,
    });
  }

  async listEntities() {
    return prisma.entity.findMany();
  }

  async getEntityById(id: string) {
    return prisma.entity.findUnique({ where: { id } });
  }

  async updateEntity(id: string, updates: Record<string, any>) {
    return prisma.entity.update({
      where: { id },
      data: { ...updates, updated_at: new Date() } as any,
    });
  }

  async deleteEntity(id: string) {
    return prisma.entity.delete({ where: { id } });
  }
}
