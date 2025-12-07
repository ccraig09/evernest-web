import { Controller, Post, Get, Param, Body } from '@nestjs/common';
import { ImportsService } from './imports.service';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';
import { UploadStatementDto } from './dto/upload-statement.dto';

@Controller('imports')
export class ImportsController {
  constructor(private readonly importsService: ImportsService) {}

  @Post('statements')
  async uploadStatement(
    @CurrentUser() user: JwtPayload,
    @Body() uploadStatementDto: UploadStatementDto,
  ) {
    return this.importsService.uploadStatement(
      user.householdId,
      user.sub,
      uploadStatementDto,
    );
  }

  @Get(':id')
  async getImportStatus(
    @CurrentUser() user: JwtPayload,
    @Param('id') id: string,
  ) {
    return this.importsService.getImportStatus(id, user.householdId);
  }

  @Post('plaid/link-token')
  async createPlaidLinkToken(@CurrentUser() user: JwtPayload) {
    return this.importsService.createPlaidLinkToken(user.householdId, user.sub);
  }

  @Post('plaid/exchange-public-token')
  async exchangePlaidPublicToken(
    @CurrentUser() user: JwtPayload,
    @Body() body: { publicToken: string },
  ) {
    return this.importsService.exchangePlaidPublicToken(
      user.householdId,
      body.publicToken,
    );
  }
}

