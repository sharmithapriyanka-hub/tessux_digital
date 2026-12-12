import { useEffect, useState } from 'react';
import { Plus, Save, Trash2 } from 'lucide-react';
import api from '../services/api';
import { useToast } from '../components/Toast';

export function WebsiteContentPage() {
  const [homePage, setHomePage] = useState(null);
  const [faqPage, setFaqPage] = useState(null);
  const [saving, setSaving] = useState(false);
  const { addToast } = useToast();

  useEffect(() => {
    api.get('/api/admin/website/pages').then((res) => {
      const pages = res.data || [];
      setHomePage(pages.find((p) => p.pageKey === 'home'));
      setFaqPage(pages.find((p) => p.pageKey === 'faqs'));
    });
  }, []);

  const saveHome = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/api/admin/website/pages/home', {
        title: homePage.title,
        heroEyebrow: homePage.heroEyebrow,
        heroHeadline: homePage.heroHeadline,
        heroSubheadline: homePage.heroSubheadline,
        body: homePage.body,
        seoTitle: homePage.seoTitle,
        seoDescription: homePage.seoDescription,
        isPublished: homePage.isPublished,
      });
      addToast('Homepage content updated & live on tessuxdigital.com');
    } catch {
      addToast('Failed to save homepage content', 'error');
    } finally {
      setSaving(false);
    }
  };

  const saveFaqs = async () => {
    setSaving(true);
    try {
      await api.put('/api/admin/website/pages/faqs', {
        title: faqPage.title,
        heroEyebrow: faqPage.heroEyebrow,
        heroHeadline: faqPage.heroHeadline,
        heroSubheadline: faqPage.heroSubheadline,
        body: faqPage.body,
        seoTitle: faqPage.seoTitle,
        seoDescription: faqPage.seoDescription,
        isPublished: faqPage.isPublished,
      });
      addToast('FAQs saved & synced');
    } catch {
      addToast('Failed to save FAQs', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (!homePage) {
    return <div className="h-64 rounded-3xl bg-white border border-[#E9ECE7] animate-pulse" />;
  }

  const body = homePage.body || {};
  const faqs = Array.isArray(faqPage?.body) ? faqPage.body : [];

  return (
    <div className="space-y-8">
      <div>
        <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#789B5A]">
          Dynamic CMS
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#242820]">
          Website Content Management
        </h1>
      </div>

      {/* Hero, About, Vision, Mission, Sections */}
      <form onSubmit={saveHome} className="rounded-3xl bg-white border border-[#E9ECE7] p-6 sm:p-8 shadow-card space-y-5">
        <h2 className="text-lg font-bold">Homepage Hero &amp; Sections</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Hero Eyebrow</label>
            <input
              value={homePage.heroEyebrow}
              onChange={(e) => setHomePage({ ...homePage, heroEyebrow: e.target.value })}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Hero Headline</label>
            <input
              value={homePage.heroHeadline}
              onChange={(e) => setHomePage({ ...homePage, heroHeadline: e.target.value })}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Hero Supporting Description</label>
          <textarea
            rows={2}
            value={homePage.heroSubheadline}
            onChange={(e) => setHomePage({ ...homePage, heroSubheadline: e.target.value })}
            className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">About Heading</label>
            <input
              value={body.aboutHeading || ''}
              onChange={(e) => setHomePage({ ...homePage, body: { ...body, aboutHeading: e.target.value } })}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">About Description</label>
            <input
              value={body.aboutDescription || ''}
              onChange={(e) => setHomePage({ ...homePage, body: { ...body, aboutDescription: e.target.value } })}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Our Vision</label>
            <textarea
              rows={3}
              value={body.vision || ''}
              onChange={(e) => setHomePage({ ...homePage, body: { ...body, vision: e.target.value } })}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Our Mission</label>
            <textarea
              rows={3}
              value={body.mission || ''}
              onChange={(e) => setHomePage({ ...homePage, body: { ...body, mission: e.target.value } })}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Our Approach</label>
            <textarea
              rows={3}
              value={body.approach || ''}
              onChange={(e) => setHomePage({ ...homePage, body: { ...body, approach: e.target.value } })}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#7651D6] text-white text-sm font-semibold hover:bg-[#6441C2]"
          >
            <Save className="w-4 h-4" /> Save Website Copy
          </button>
        </div>
      </form>

      {/* FAQs Editor */}
      {faqPage && (
        <div className="rounded-3xl bg-white border border-[#E9ECE7] p-6 sm:p-8 shadow-card space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">FAQs Management</h2>
            <button
              type="button"
              onClick={() =>
                setFaqPage({
                  ...faqPage,
                  body: [...faqs, { question: 'New Question?', answer: 'Answer details...' }],
                })
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EEE8FA] text-[#7651D6] text-xs font-semibold"
            >
              <Plus className="w-3.5 h-3.5" /> Add FAQ
            </button>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] space-y-2.5">
                <div className="flex items-center gap-2">
                  <input
                    value={faq.question}
                    onChange={(e) => {
                      const copy = [...faqs];
                      copy[idx] = { ...copy[idx], question: e.target.value };
                      setFaqPage({ ...faqPage, body: copy });
                    }}
                    className="flex-1 px-3.5 py-2 rounded-xl bg-white border border-[#E9ECE7] text-sm font-semibold"
                  />
                  <button
                    type="button"
                    onClick={() => setFaqPage({ ...faqPage, body: faqs.filter((_, i) => i !== idx) })}
                    className="p-2 rounded-xl text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <textarea
                  rows={2}
                  value={faq.answer}
                  onChange={(e) => {
                    const copy = [...faqs];
                    copy[idx] = { ...copy[idx], answer: e.target.value };
                    setFaqPage({ ...faqPage, body: copy });
                  }}
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E9ECE7] text-sm"
                />
              </div>
            ))}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={saveFaqs}
              disabled={saving}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#789B5A] text-white text-sm font-semibold"
            >
              <Save className="w-4 h-4" /> Save FAQs
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function SeoManagementPage() {
  const [pages, setPages] = useState([]);
  const [settings, setSettings] = useState(null);
  const { addToast } = useToast();

  useEffect(() => {
    Promise.all([
      api.get('/api/admin/website/pages'),
      api.get('/api/admin/website/settings'),
    ]).then(([pRes, sRes]) => {
      setPages(pRes.data || []);
      setSettings(sRes.data);
    });
  }, []);

  const savePageSeo = async (page) => {
    await api.put(`/api/admin/website/pages/${page.pageKey}`, {
      title: page.title,
      heroEyebrow: page.heroEyebrow,
      heroHeadline: page.heroHeadline,
      heroSubheadline: page.heroSubheadline,
      body: page.body,
      seoTitle: page.seoTitle,
      seoDescription: page.seoDescription,
      isPublished: page.isPublished,
    });
    addToast(`SEO updated for ${page.pageKey}`);
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#789B5A]">
          Search Engine Optimization
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#242820]">
          SEO Management
        </h1>
      </div>

      {settings && (
        <div className="rounded-3xl bg-white border border-[#E9ECE7] p-6 shadow-card space-y-2">
          <div className="text-xs font-mono uppercase text-[#7651D6]">Global Default SEO</div>
          <div className="font-bold">{settings.seoDefaultTitle}</div>
          <p className="text-sm text-[#242820]/65">{settings.seoDefaultDescription}</p>
        </div>
      )}

      <div className="space-y-4">
        {pages.map((p, idx) => (
          <div key={p.pageKey} className="rounded-3xl bg-white border border-[#E9ECE7] p-6 shadow-card space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold capitalize">{p.title} ({p.pageKey})</h2>
              <button
                type="button"
                onClick={() => savePageSeo(p)}
                className="px-4 py-2 rounded-full bg-[#7651D6] text-white text-xs font-semibold"
              >
                Save SEO
              </button>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Meta Title</label>
              <input
                value={p.seoTitle}
                onChange={(e) => {
                  const copy = [...pages];
                  copy[idx] = { ...copy[idx], seoTitle: e.target.value };
                  setPages(copy);
                }}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Meta Description</label>
              <textarea
                rows={2}
                value={p.seoDescription}
                onChange={(e) => {
                  const copy = [...pages];
                  copy[idx] = { ...copy[idx], seoDescription: e.target.value };
                  setPages(copy);
                }}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
