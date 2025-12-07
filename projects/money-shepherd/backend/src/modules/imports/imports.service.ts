import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  Logger,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../prisma/prisma.service';
import { UploadStatementDto } from './dto/upload-statement.dto';

@Injectable()
export class ImportsService {
  private readonly logger = new Logger(ImportsService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {}

  async uploadStatement(
    householdId: string | null,
    userId: string,
    uploadStatementDto: UploadStatementDto,
  ) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    const { accountId, fileType, fileContent, fileName } = uploadStatementDto;

    // Verify account belongs to household
    const account = await this.prisma.account.findFirst({
      where: { id: accountId, householdId },
    });

    if (!account) {
      throw new NotFoundException('Account not found');
    }

    // Create import record
    const statementImport = await this.prisma.statementImport.create({
      data: {
        householdId,
        accountId,
        userId,
        fileName,
        fileType,
        status: 'PENDING',
        rowsImported: 0,
      },
    });

    // In a real implementation, this would:
    // 1. Parse the CSV/PDF content
    // 2. Extract transactions
    // 3. Use AI to categorize them
    // 4. Create transaction records
    // For now, we'll simulate this

    this.logger.log(`Statement import started: ${statementImport.id}`);

    // Simulate async processing (in real app, use a queue)
    setTimeout(async () => {
      try {
        // Parse CSV content (simplified)
        const lines = fileContent.split('\n').filter((l) => l.trim());
        const transactionCount = Math.max(0, lines.length - 1); // Minus header

        await this.prisma.statementImport.update({
          where: { id: statementImport.id },
          data: {
            status: 'COMPLETED',
            rowsImported: transactionCount,
            completedAt: new Date(),
          },
        });

        this.logger.log(
          `Statement import completed: ${statementImport.id}, ${transactionCount} rows`,
        );
      } catch (error) {
        await this.prisma.statementImport.update({
          where: { id: statementImport.id },
          data: {
            status: 'FAILED',
            errorLog: error instanceof Error ? error.message : 'Unknown error',
          },
        });

        this.logger.error(`Statement import failed: ${statementImport.id}`, error);
      }
    }, 1000);

    return {
      id: statementImport.id,
      status: 'PENDING',
      message: 'Statement upload started. Check status for progress.',
    };
  }

  async getImportStatus(id: string, householdId: string | null) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    const statementImport = await this.prisma.statementImport.findFirst({
      where: { id, householdId },
      include: {
        account: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    if (!statementImport) {
      throw new NotFoundException('Import not found');
    }

    return {
      id: statementImport.id,
      status: statementImport.status,
      fileName: statementImport.fileName,
      fileType: statementImport.fileType,
      rowsImported: statementImport.rowsImported,
      errorLog: statementImport.errorLog,
      account: statementImport.account,
      createdAt: statementImport.createdAt,
      completedAt: statementImport.completedAt,
    };
  }

  async createPlaidLinkToken(householdId: string | null, userId: string) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    // Stub implementation - in real app, this would call Plaid API
    const plaidClientId = this.configService.get<string>('PLAID_CLIENT_ID');
    const plaidSecret = this.configService.get<string>('PLAID_SECRET');

    if (!plaidClientId || !plaidSecret) {
      return {
        message: 'Plaid integration not configured',
        note: 'Set PLAID_CLIENT_ID and PLAID_SECRET environment variables',
        linkToken: null,
      };
    }

    // In real implementation:
    // const plaidClient = new PlaidApi(configuration);
    // const response = await plaidClient.linkTokenCreate({...});

    return {
      message: 'Plaid link token stub',
      note: 'Full Plaid integration coming in V1',
      linkToken: 'link-sandbox-stub-token',
      expiration: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
    };
  }

  async exchangePlaidPublicToken(
    householdId: string | null,
    publicToken: string,
  ) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    // Stub implementation
    this.logger.log(`Plaid public token exchange requested: ${publicToken}`);

    return {
      message: 'Plaid token exchange stub',
      note: 'Full Plaid integration coming in V1',
      success: false,
    };
  }
}

