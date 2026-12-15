import { QdrantPayload} from './qdrant-pauload.js';

export class QdrantResult {
  id: string;
  version: number;
  score: number;
  payload: QdrantPayload;
}
