import { IsString, IsEmail, IsOptional, IsEnum, IsObject } from 'class-validator';
import { TenancyModel } from '../entities/tenant.entity';

export class CreateTenantDto {
  @IsString()
  name: string;

  @IsString()
  subdomain: string;

  @IsOptional()
  @IsString()
  domain?: string;

  @IsOptional()
  @IsEnum(TenancyModel)
  tenancyModel?: TenancyModel;

  @IsOptional()
  @IsString()
  region?: string;

  @IsOptional()
  @IsObject()
  metadata?: Record<string, any>;
}
