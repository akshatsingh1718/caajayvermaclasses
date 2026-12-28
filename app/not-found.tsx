import { Button } from '@/components/motion';
import { PageHeader } from '@/components/page-header';

export default function NotFound() {
  return (
    <>
      <PageHeader title="We can’t find that page"><p>The link may be old or mistyped. Every batch is listed on the home page.</p></PageHeader>
      <div className="wrap py-section"><Button href="/#batches" variant="navy">Find your batch</Button></div>
    </>
  );
}
