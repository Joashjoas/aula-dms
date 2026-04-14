import { EnrollmentDto } from "@enrollment/application/dto/enrollment.dto";
import { EnrollmentService } from "@enrollment/application/services/enrollment.service";
import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from "@nestjs/common";
import { HateoasItem, HateoasList } from "@shared/infra/hateoas";

@Controller("enrollments")
export class EnrollmentsController {
  constructor(private readonly enrollmentService: EnrollmentService) {}

  @Get("class-offering/:classOfferingId")
  @HateoasList<EnrollmentDto>({
    basePath: "/enrollments",
    itemLinks: (item) => ({
      self: { href: `/enrollments/${item.id}`, method: "GET" },
      cancel:
        item.status === "active"
          ? { href: `/enrollments/${item.id}`, method: "DELETE" }
          : null,
    }),
  })
  async findByClassOffering(
    @Param("classOfferingId") classOfferingId: string,
    @Query("page", new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query("limit", new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ) {
    return this.enrollmentService.listByClassOffering(classOfferingId, {
      page,
      limit,
    });
  }

  @Get(":id")
  @HateoasItem<EnrollmentDto>({
    basePath: "/enrollments",
    itemLinks: (item) => ({
      self: { href: `/enrollments/${item.id}`, method: "GET" },
      cancel:
        item.status === "active"
          ? { href: `/enrollments/${item.id}`, method: "DELETE" }
          : null,
      create: { href: "/enrollments", method: "POST" },
    }),
  })
  async findById(@Param("id") id: string) {
    return this.enrollmentService.findById(id);
  }

  @Post()
  async enroll(@Body() body: { studentId: string; classOfferingId: string }) {
    return this.enrollmentService.enroll(body);
  }

  @Delete(":id")
  async cancel(@Param("id") id: string) {
    return this.enrollmentService.cancel(id);
  }
}
