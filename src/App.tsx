import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import Guides from '@/pages/Guides';
import Process from '@/pages/Process';
import About from '@/pages/About';
import Enquiry from '@/pages/Enquiry';
import { PolicyLibraryPage, PolicyDetailPage } from '@/pages/Policies';
import { POLICIES } from '@/data/policies';

function NotFound() {
  return (
    <section className="section-pad py-24 text-center">
      <p className="mono-label text-cobalt-600 mb-3">404</p>
      <h1 className="text-3xl font-extrabold text-slate-900">Page not found</h1>
      <p className="mt-3 text-slate-600">The page you requested does not exist. Try the navigation above.</p>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/guides" element={<Guides />} />
          <Route path="/process" element={<Process />} />
          <Route path="/about" element={<About />} />
          <Route path="/enquiry" element={<Enquiry />} />
          <Route path="/policies" element={<PolicyLibraryPage />} />
          {POLICIES.map((p) => (
            <Route key={p.slug} path={`/policies/${p.slug}`} element={<PolicyDetailPage />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
