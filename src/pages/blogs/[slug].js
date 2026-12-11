import React, { useEffect, useState } from 'react';
import SeoHead from '@/components/SeoHead';
import { useRouter } from 'next/router';
import { data } from "../../../assets/data.js";
import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import CityFooter from '@/components/CityFooter.jsx';
import CityNavbar from '@/components/navbar/CityNavbar.jsx';
import { ClipLoader } from "react-spinners";
import { FACEBOOK_URL } from "@/lib/constants";

const getFormattedDate = (dateStr) => {
  try {
    if (!dateStr) return "2026-05-26";
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return "2026-05-26";
    return d.toISOString().split('T')[0];
  } catch (e) {
    return "2026-05-26";
  }
};

const BlogPage = ({
  blogData: initialBlogData,
  recentBlogs: initialRecentBlogs = [],
  currentIndex: initialCurrentIndex = -1,
  slug: propSlug,
}) => {
  const router = useRouter();
  const slug = propSlug || router.query.slug;
  const [blogData, setBlogData] = useState(initialBlogData || null);
  const [recentBlogs, setRecentBlogs] = useState(initialRecentBlogs);
  const [currentIndex, setCurrentIndex] = useState(initialCurrentIndex);
  const [loading, setLoading] = useState(false);

  const override = {
    display: "block",
    margin: "0 auto",
    border: "4px solid red",
  };

  useEffect(() => {
    if (initialBlogData) {
      setBlogData(initialBlogData);
      setRecentBlogs(initialRecentBlogs);
      setCurrentIndex(initialCurrentIndex);
    } else if (router.query.slug) {
      const blogList = data.blogPage;
      const index = blogList.findIndex((blog) => String(blog.id) === String(router.query.slug));

      if (index !== -1) {
        setBlogData(blogList[index]);
        setCurrentIndex(index);

        const filtered = blogList.filter((_, i) => i !== index);
        setRecentBlogs(filtered);
      } else {
        setRecentBlogs(blogList);
      }
    }
  }, [initialBlogData, initialRecentBlogs, initialCurrentIndex, router.query.slug]);

  // Handle loader with minimum display time
  useEffect(() => {
    let timeout;

    const handleStart = () => {
      setLoading(true);
    };

    const handleComplete = () => {
      timeout = setTimeout(() => {
        setLoading(false);
      }, 500); // Minimum 500ms duration
    };

    router.events.on('routeChangeStart', handleStart);
    router.events.on('routeChangeComplete', handleComplete);
    router.events.on('routeChangeError', handleComplete);

    return () => {
      clearTimeout(timeout);
      router.events.off('routeChangeStart', handleStart);
      router.events.off('routeChangeComplete', handleComplete);
      router.events.off('routeChangeError', handleComplete);
    };
  }, []);

  const handleNavigation = (direction) => {
    const newIndex = direction === 'prev' ? currentIndex - 1 : currentIndex + 1;
    if (newIndex >= 0 && newIndex < data.blogPage.length) {
      const newBlog = data.blogPage[newIndex];
      router.push(`/blogs/${newBlog.id}`);
    }
  };

  if (router.isFallback) {
    return <div className="min-h-screen bg-white flex items-center justify-center">Loading...</div>;
  }

  return (
    <div>
      <SeoHead
        title={
          blogData
            ? `${blogData.heading} | Jassal Signs`.length <= 60
              ? `${blogData.heading} | Jassal Signs`
              : blogData.heading
            : "Blog | Jassal Signs"
        }
        description={
          blogData
            ? blogData.metaDescription ||
              blogData.desc.replace(/<[^>]*>?/gm, "").replace(/\s+/g, " ").trim().substring(0, 160)
            : "Read our latest blog at Jassal Signs."
        }
        path={`/blogs/${blogData?.id || slug}`}
        image={blogData?.image}
        type="article"
      >
        {/* FAQPage Schema */}
        {blogData?.faqs && blogData.faqs.length > 0 && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": blogData.faqs.map((faq) => ({
                  "@type": "Question",
                  "name": faq.question,
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": faq.answer.replace(/<[^>]*>?/gm, '')
                  }
                }))
              })
            }}
          />
        )}
        {/* Article (BlogPosting) Schema */}
        {blogData && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "BlogPosting",
                "mainEntityOfPage": {
                  "@type": "WebPage",
                  "@id": `https://www.jassalsignsedm.com/blogs/${blogData.id}`
                },
                "headline": blogData.heading,
                "description": blogData.desc.replace(/<[^>]*>?/gm, '').substring(0, 160).trim(),
                "image": blogData.image.startsWith('http') ? blogData.image : `https://www.jassalsignsedm.com${blogData.image}`,
                "author": {
                  "@type": "Organization",
                  "name": blogData.author || "Jassal Signs",
                  "url": "https://www.jassalsignsedm.com"
                },
                "publisher": {
                  "@type": "Organization",
                  "name": "Jassal Signs",
                  "logo": {
                    "@type": "ImageObject",
                    "url": "https://www.jassalsignsedm.com/logo.png"
                  }
                },
                "datePublished": getFormattedDate(blogData.datePublished || blogData.date),
                "dateModified": getFormattedDate(blogData.dateModified || blogData.date)
              })
            }}
          />
        )}
        {/* BreadcrumbList Schema */}
        {blogData && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://www.jassalsignsedm.com"
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "Blogs",
                    "item": "https://www.jassalsignsedm.com/blogs"
                  },
                  {
                    "@type": "ListItem",
                    "position": 3,
                    "name": blogData.heading,
                    "item": `https://www.jassalsignsedm.com/blogs/${blogData.id}`
                  }
                ]
              })
            }}
          />
        )}
      </SeoHead>
      {/* Loader Overlay */}
      {loading && (
      <div className="fixed inset-0 bg-gray-700/30 backdrop-blur-md z-50 flex items-center justify-center">
   <ClipLoader
        color={"red"}
        loading={loading}
        cssOverride={override}
        size={40}
        aria-label="Loading Spinner"
        data-testid="loader"
      />
</div>
      )}

      <CityNavbar />

      {/* Hero Section */}
      <div
        className="relative bg-no-repeat bg-bottom bg-cover text-white flex justify-center items-center "
        style={{
          backgroundImage: "url('/blogsbg.webp')",
          height: '400px',
        }}
      >
        <div className="absolute inset-0 bg-black/30 "></div>
        <div className='flex flex-col justify-center gap-4 items-center'>
        <span className="text-5xl relative font-bold z-10">BLOGS</span>
       <h4 className="text-md font-semibold">{`blogs > ${router.query.slug}`}</h4>
       </div>
      </div>

      {/* Content Grid */}
      <div className="md:max-w-[90vw] max-w-[95vw]  mx-auto grid grid-cols-[68%_30%] gap-[2%] my-10">
        {/* Left Content */}
        <div className='border-0 border-r-1 border-gray-400 pr-2'>
          <div className='flex gap-6'>
            <div className="flex-1 relative overflow-hidden rounded-md max-w-[450px]">
              <img
                src={`${blogData?.image}`}
                alt="Blog"
                className="w-full object-cover transition-transform duration-500 hover:scale-105"
              />
              {/* Elegant Branding Logo Watermark */}
              <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-xl shadow-lg border border-gray-100/50 flex items-center justify-center">
                <img src="/logo.webp" width={963} height={259} alt="Jassal Signs" className="h-7 w-auto object-contain" />
              </div>
            </div>
            <div className="flex-1 flex flex-col justify-start gap-4 py-5">
              <h1 className="text-4xl font-bold text-black">{blogData?.heading}</h1>
              <p className="text-xl text-red-700">Category: {blogData?.category || "Branding"}</p>
              <div className="flex space-x-4 text-xl text-white">
                <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="bg-blue-600 p-2 rounded-full">
                  <FaFacebookF />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="bg-blue-800 p-2 rounded-full">
                  <FaLinkedinIn />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="bg-pink-600 p-2 rounded-full">
                  <FaInstagram />
                </a>
              </div>
            </div>
          </div>

          {/* Description */}
          <div dangerouslySetInnerHTML={{ __html: blogData?.desc || '' }} className='my-5 text-[20px]' />

          {/* Author Info */}
          <div className="flex items-center justify-between pt-5 mt-10 text-gray-600 text-sm">
            <div className="flex items-center gap-3">
              <img src={`${blogData?.userImage || '/favicon.png'}`} loading="lazy" decoding="async" className="w-12 h-12 rounded-full object-cover" alt="Author" />
              <div>
                <p className="font-semibold text-xl text-black">{blogData?.author || "Jassal Signs"}</p>
                <p className="text-[18px]">{blogData?.date ? `Posted on ${blogData.date}` : "Posted on May 26, 2026"}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className='overflow-hidden'>
          <div className='bg-[#ED1D26] p-2'>
            <h2 className='text-white text-3xl font-bold'>RECENT BLOGS</h2>
          </div>
          <ul className="pl-2">
            {recentBlogs.length > 0 ? (
              recentBlogs.map((blog, index) => (
                <li
                  key={index}
                  className='grid grid-cols-[35%_65%] my-4 cursor-pointer'
                  onClick={() => router.push(`/blogs/${blog.id}`)}
                >
                  <img src={`${blog.image}`} loading="lazy" decoding="async" alt='image' className='rounded-md' />
                  <h4 className='text-xl pl-2 text-black'>{blog.heading}</h4>
                </li>
              ))
            ) : (
              <h3 className='text-gray-500 px-4 py-3'>No blogs to show.</h3>
            )}
          </ul>
        </div>
      </div>

      {/* Next / Previous Navigation */}
      <div className="flex max-w-[1280px] mx-auto border-y border-gray-400 mb-10 py-5 justify-between px-10 mt-10 space-x-4">
        <button
          onClick={() => handleNavigation('prev')}
          disabled={currentIndex <= 0}
          className={`px-4 py-2 outline-none  ${
            currentIndex <= 0
              ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
              : 'bg-[#ED1D26] text-white'
          }`}
        >
          Previous
        </button>
        <button
          onClick={() => handleNavigation('next')}
          disabled={currentIndex >= data.blogPage.length - 1}
          className={`px-4 py-2 outline-none  ${
            currentIndex >= data.blogPage.length - 1
              ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
              : 'bg-[#ED1D26] text-white'
          }`}
        >
          Next
        </button>
      </div>

      <CityFooter />
    </div>
  );
};

export async function getStaticPaths() {
  const paths = data.blogPage.map((blog) => ({
    params: { slug: String(blog.id) },
  }));

  return {
    paths,
    fallback: "blocking",
  };
}

export async function getStaticProps({ params }) {
  const slug = params?.slug;
  const blogList = data.blogPage;
  const index = blogList.findIndex((blog) => String(blog.id) === String(slug));

  if (index === -1) {
    return {
      notFound: true,
    };
  }

  const blogData = blogList[index];
  const recentBlogs = blogList.filter((_, i) => i !== index);

  return {
    props: {
      blogData,
      recentBlogs,
      currentIndex: index,
      slug,
    },
    revalidate: 3600,
  };
}

export default BlogPage;
