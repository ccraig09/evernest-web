import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  Query,
} from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { UpdateTransactionDto } from './dto/update-transaction.dto';
import { TransactionQueryDto } from './dto/transaction-query.dto';
import { CreateSplitDto } from './dto/create-split.dto';

@Controller('transactions')
export class TransactionsController {
  constructor(private readonly transactionsService: TransactionsService) {}

  @Get()
  async findAll(
    @CurrentUser() user: JwtPayload,
    @Query() query: TransactionQueryDto,
  ) {
    return this.transactionsService.findAll(user.householdId, query);
  }

  @Get(':id')
  async findOne(
    @CurrentUser() user: JwtPayload,
    @Param('id') id: string,
  ) {
    return this.transactionsService.findOne(id, user.householdId);
  }

  @Post()
  async create(
    @CurrentUser() user: JwtPayload,
    @Body() createTransactionDto: CreateTransactionDto,
  ) {
    return this.transactionsService.create(
      user.householdId,
      user.sub,
      createTransactionDto,
    );
  }

  @Patch(':id')
  async update(
    @CurrentUser() user: JwtPayload,
    @Param('id') id: string,
    @Body() updateTransactionDto: UpdateTransactionDto,
  ) {
    return this.transactionsService.update(
      id,
      user.householdId,
      updateTransactionDto,
    );
  }

  @Post(':id/splits')
  async createSplits(
    @CurrentUser() user: JwtPayload,
    @Param('id') id: string,
    @Body() createSplitDto: CreateSplitDto,
  ) {
    return this.transactionsService.createSplits(
      id,
      user.householdId,
      createSplitDto,
    );
  }

  @Patch(':id/review')
  async markReviewed(
    @CurrentUser() user: JwtPayload,
    @Param('id') id: string,
  ) {
    return this.transactionsService.markReviewed(id, user.householdId);
  }
}

