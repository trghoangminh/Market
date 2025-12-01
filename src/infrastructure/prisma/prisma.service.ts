import { Injectable } from '@nestjs/common';

/**
 * PrismaService
 *
 * Để đơn giản và tránh phụ thuộc vào client Prisma đã generate (Prisma 7 yêu cầu cấu hình mới),
 * service này đóng vai trò là abstraction được inject cho repository.
 * Khi bạn cấu hình Prisma đầy đủ, có thể sửa lại class này để extends PrismaClient.
 */
@Injectable()
export class PrismaService {
  // cho phép truy cập động các property như prisma.product,...
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}


