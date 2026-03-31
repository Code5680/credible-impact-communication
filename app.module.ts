import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { PrismaService } from "./prisma/prisma.service";
import { ProjectsController } from "./modules/projects/projects.controller";
import { ProjectsService } from "./modules/projects/projects.service";
import { ContentAssetsController } from "./modules/content-assets/content-assets.controller";
import { ContentAssetsService } from "./modules/content-assets/content-assets.service";
import { EvidenceController } from "./modules/evidence/evidence.controller";
import { EvidenceService } from "./modules/evidence/evidence.service";

@Module({
  imports: [],
  controllers: [AppController, ProjectsController, ContentAssetsController, EvidenceController],
  providers: [PrismaService, ProjectsService, ContentAssetsService, EvidenceService]
})
export class AppModule {}
