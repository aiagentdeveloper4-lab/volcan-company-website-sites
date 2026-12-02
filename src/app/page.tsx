import { Website } from '@/components/Website';
export default function Home(){return <Website deliveryConfigured={Boolean(process.env.INQUIRY_WEBHOOK_URL)}/>;}
