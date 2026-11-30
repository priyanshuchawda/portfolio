import { getAiProfile } from '@/lib/ai-profile';

export const dynamic = 'force-static';

export function GET() {
  return Response.json(getAiProfile());
}
