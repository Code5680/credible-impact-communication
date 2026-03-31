import { Controller, Get } from "@nestjs/common";

@Controller()
export class AppController {
  @Get("/health/live")
  live() {
    return { status: "ok" };
  }

  @Get("/health/ready")
  ready() {
    return { status: "ready" };
  }
}
