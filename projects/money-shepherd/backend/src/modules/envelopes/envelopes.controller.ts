import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
} from '@nestjs/common';
import { EnvelopesService } from './envelopes.service';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';
import { CreateEnvelopeDto } from './dto/create-envelope.dto';
import { UpdateEnvelopeDto } from './dto/update-envelope.dto';
import { AssignFundsDto } from './dto/assign-funds.dto';
import { ReallocateFundsDto } from './dto/reallocate-funds.dto';

@Controller('envelopes')
export class EnvelopesController {
  constructor(private readonly envelopesService: EnvelopesService) {}

  @Get()
  async findAll(@CurrentUser() user: JwtPayload) {
    return this.envelopesService.findAll(user.householdId);
  }

  @Get('summary')
  async getSummary(@CurrentUser() user: JwtPayload) {
    return this.envelopesService.getSummary(user.householdId);
  }

  @Get(':id')
  async findOne(
    @CurrentUser() user: JwtPayload,
    @Param('id') id: string,
  ) {
    return this.envelopesService.findOne(id, user.householdId);
  }

  @Post()
  async create(
    @CurrentUser() user: JwtPayload,
    @Body() createEnvelopeDto: CreateEnvelopeDto,
  ) {
    return this.envelopesService.create(user.householdId, createEnvelopeDto);
  }

  @Patch(':id')
  async update(
    @CurrentUser() user: JwtPayload,
    @Param('id') id: string,
    @Body() updateEnvelopeDto: UpdateEnvelopeDto,
  ) {
    return this.envelopesService.update(id, user.householdId, updateEnvelopeDto);
  }

  @Delete(':id')
  async remove(
    @CurrentUser() user: JwtPayload,
    @Param('id') id: string,
  ) {
    return this.envelopesService.remove(id, user.householdId);
  }

  @Post('assign')
  async assignFunds(
    @CurrentUser() user: JwtPayload,
    @Body() assignFundsDto: AssignFundsDto,
  ) {
    return this.envelopesService.assignFunds(user.householdId, assignFundsDto);
  }

  @Post('reallocate')
  async reallocateFunds(
    @CurrentUser() user: JwtPayload,
    @Body() reallocateFundsDto: ReallocateFundsDto,
  ) {
    return this.envelopesService.reallocateFunds(
      user.householdId,
      reallocateFundsDto,
    );
  }
}

