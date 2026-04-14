import { AcademicModule } from "@academic/academic.module";
import { AttendanceModule } from "@attendance/attendance.module";
import { ClassOfferingModule } from "@class-offering/class-offering.module";
import { EnrollmentModule } from "@enrollment/enrollment.module";
import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { APP_INTERCEPTOR } from "@nestjs/core";
import { HateoasInterceptor } from "@shared/infra/hateoas";
import { SharedModule } from "@shared/shared.module";

@Module({
  imports: [
    ConfigModule.forRoot(),
    AcademicModule,
    ClassOfferingModule,
    EnrollmentModule,
    AttendanceModule,
    SharedModule,
  ],
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: HateoasInterceptor,
    },
  ],
})
export class AppModule {}
