import { ApiProperty } from '@nestjs/swagger';

const CODE = 'SUCCESS';

export class SuccessResponseDto {
  @ApiProperty({
    default: CODE,
  })
  readonly code: string = CODE;
}
