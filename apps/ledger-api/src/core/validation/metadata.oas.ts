// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { IOpenApiModule } from '../openapi/openapi.type.js';
import { metadataKeySchema, metadataSchema, saveMetadataSchema } from './metadata.dto.js';

export const metadataOpenApi: IOpenApiModule = {
  sharedSchemas: { Metadata: metadataSchema },
  requestSchemas: { SaveMetadataRequest: saveMetadataSchema },
  parameters: {
    MetadataKey: {
      in: 'path',
      name: 'key',
      description: 'The metadata key to remove.',
      schema: metadataKeySchema,
    },
  },
};
