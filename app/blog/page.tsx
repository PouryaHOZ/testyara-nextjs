'use client'

import { getBlogPosts, getUniqueCategories, getUniqueTags } from '@/lib/contentful';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState, useCallback, useRef } from 'react';

function debounce<T extends (...args: unknown[]) => void>(func: T, wait = 300) {
  let timeout: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

// Removed unused BlogPageProps interface

// generateMetadata will now be handled separately or kept static, as this is a client component.
// Removing generateMetadata from here as it's not suitable for client components with dynamic searchParams
import { BlogPost } from '@/lib/contentful'; // Import BlogPost interface

const POSTS_PER_PAGE = 6; // تعداد پست در هر صفحه

export default function BlogPage() {
  const router = useRouter();
  const currentSearchParams = useSearchParams();

  const initialQuery = currentSearchParams.get('query') || '';
  const initialCategories = currentSearchParams.getAll('category');
  const initialTags = currentSearchParams.getAll('tag');

  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(initialCategories);
  const [selectedTags, setSelectedTags] = useState<string[]>(initialTags);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [totalPosts, setTotalPosts] = useState(0);
  const [uniqueCategories, setUniqueCategories] = useState<string[]>([]);
  const [uniqueTags, setUniqueTags] = useState<string[]>([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);
  const [isLoadingTags, setIsLoadingTags] = useState(true);
  const [isLoadingPosts, setIsLoadingPosts] = useState(true);
  // const [featuredPost, setFeaturedPost] = useState<BlogPost | null>(null); // State for featured post
  // const [isLoadingFeaturedPost, setIsLoadingFeaturedPost] = useState(true);

  // Get currentPage from currentSearchParams directly
  const currentPage = Number(currentSearchParams.get('page')) || 1;

  // Define the actual fetch function
  const fetchPosts = useCallback(async (query: string, page: number, categories: string[], tags: string[]) => {
    setIsLoadingPosts(true);
    try {
      const skip = (page - 1) * POSTS_PER_PAGE;
      const { items, total } = await getBlogPosts({
        limit: POSTS_PER_PAGE,
        skip: skip,
        query: query,
        categories: categories.length > 0 ? categories : undefined,
        tags: tags.length > 0 ? tags : undefined,
      });
      setPosts(items);
      setTotalPosts(total);

      const newSearchParams = new URLSearchParams();
      if (query) newSearchParams.set('query', query);
      categories.forEach(cat => newSearchParams.append('category', cat));
      tags.forEach(tag => newSearchParams.append('tag', tag));
      newSearchParams.set('page', page.toString());
      router.push(`/blog?${newSearchParams.toString()}`);
    } finally {
      setIsLoadingPosts(false);
    }
  }, [router, setPosts, setTotalPosts, setIsLoadingPosts]);

  // Debounce the fetchPosts function
  const debouncedFetchPostsRef = useRef(debounce(fetchPosts, 500));

  useEffect(() => {
    const fetchFilters = async () => {
      setIsLoadingCategories(true);
      setIsLoadingTags(true);
      try {
        const categories = await getUniqueCategories();
        const tags = await getUniqueTags();
        setUniqueCategories(categories);
        setUniqueTags(tags);
      } finally {
        setIsLoadingCategories(false);
        setIsLoadingTags(false);
      }
    };

    // const fetchFeatured = async () => {
    //   setIsLoadingFeaturedPost(true);
    //   try {
    //     const post = await getFeaturedBlogPost();
    //     setFeaturedPost(post);
    //   } finally {
    //     setIsLoadingFeaturedPost(false);
    //   }
    // };

    fetchFilters();
    // fetchFeatured();
  }, []);

  useEffect(() => {
    debouncedFetchPostsRef.current(searchTerm, currentPage, selectedCategories, selectedTags);
  }, [searchTerm, currentPage, selectedCategories, selectedTags, debouncedFetchPostsRef]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
    // debouncedFetchPosts will be called by useEffect
  };

  const handleCategoryChange = (category: string) => {
    const newCategories = selectedCategories.includes(category)
      ? selectedCategories.filter(c => c !== category)
      : [...selectedCategories, category];
    setSelectedCategories(newCategories);
    // debouncedFetchPosts will be called by useEffect
  };

  const handleTagChange = (tag: string) => {
    const newTags = selectedTags.includes(tag)
      ? selectedTags.filter(t => t !== tag)
      : [...selectedTags, tag];
    setSelectedTags(newTags);
    // debouncedFetchPosts will be called by useEffect
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedCategories([]);
    setSelectedTags([]);
    // The useEffect for debouncedFetchPosts will handle the refetching with cleared filters
  };

  const generatePageNumbers = (currentPage: number, totalPages: number) => {
    const pageNumbers = [];
    const maxPagesToShow = 5; // e.g., 1 ... 4 5 6 ... 10

    if (totalPages <= maxPagesToShow) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      pageNumbers.push(1);
      if (currentPage > 3) {
        pageNumbers.push('...');
      }

      let startPage = Math.max(2, currentPage - 1);
      let endPage = Math.min(totalPages - 1, currentPage + 1);

      if (currentPage === 1) {
        endPage = startPage + 2; // Show 1 2 3 ...
      } else if (currentPage === totalPages) {
        startPage = endPage - 2; // Show ... 8 9 10
      }

      for (let i = startPage; i <= endPage; i++) {
        if (i > 1 && i < totalPages) {
          pageNumbers.push(i);
        }
      }

      if (currentPage < totalPages - 2) {
        pageNumbers.push('...');
      }
      if (totalPages > 1) {
        pageNumbers.push(totalPages);
      }
    }
    return pageNumbers;
  };

  const totalPages = Math.ceil(totalPosts / POSTS_PER_PAGE);

  return (
    <main className="container mx-auto px-4 py-12 mt-16 bg-slate-50 rounded-lg shadow-inner">
      <h1 className="border-b-4 font-extrabold text-4xl text-center border-emerald-500 w-fit mx-auto pb-4 mb-10 shadow-sm text-gray-900">وبلاگ تست یارا</h1>

      <div className="flex flex-col lg:flex-row-reverse gap-8">
        {/* Sidebar for Filters */}
        <aside className="lg:w-1/4 w-full bg-white p-6 rounded-xl shadow-lg h-fit border border-gray-200">
          <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b-2 border-emerald-300 pb-4">فیلترها</h2>
          
          {/* Clear Filters Button */}
          {(searchTerm || selectedCategories.length > 0 || selectedTags.length > 0) && (
            <button
              onClick={handleClearFilters}
              className="w-full mb-6 px-4 py-2 bg-red-600 text-white rounded-md shadow-md hover:bg-red-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            >
              پاک کردن فیلترها
            </button>
          )}
          
          {/* Search Input */}
          <div className="mb-6">
        <input
          type="text"
          placeholder="جستجو در وبلاگ..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 text-right shadow-sm"
          value={searchTerm}
          onChange={handleSearchChange}
        />
      </div>

          {/* Categories Filter */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3 text-gray-700">دسته‌بندی‌ها</h3>
            <div className="flex flex-wrap gap-2">
              {isLoadingCategories ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="animate-pulse bg-gray-200 h-9 w-24 rounded-full"></div>
                ))
              ) : (
                uniqueCategories.map(category => (
          <button
            key={category}
            onClick={() => handleCategoryChange(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 shadow-sm ${
                      selectedCategories.includes(category) ? 'bg-emerald-600 text-white hover:bg-emerald-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category}
          </button>
                ))
              )}
            </div>
      </div>

          {/* Tags Filter */}
          <div>
            <h3 className="text-lg font-semibold mb-3 text-gray-700">برچسب‌ها</h3>
            <div className="flex flex-wrap gap-2">
              {isLoadingTags ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="animate-pulse bg-gray-200 h-9 w-20 rounded-full"></div>
                ))
              ) : (
                uniqueTags.map(tag => (
          <button
            key={tag}
            onClick={() => handleTagChange(tag)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 shadow-sm ${
                      selectedTags.includes(tag) ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {tag}
          </button>
                ))
              )}
            </div>
      </div>
        </aside>

        {/* Main Content Area */}
        <section className="lg:w-3/4 w-full">
          {/* Removed featured post section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {isLoadingPosts ? (
              Array.from({ length: POSTS_PER_PAGE }).map((_, i) => (
                <div key={i} className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col animate-pulse">
                  <div className="relative w-full aspect-video bg-gray-300"></div>
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="h-6 bg-gray-300 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-300 rounded w-1/2 mb-4"></div>
                    <div className="h-4 bg-gray-300 rounded w-full mb-4"></div>
                    <div className="h-4 bg-gray-300 rounded w-5/6"></div>
                  </div>
                </div>
              ))
            ) : posts.length === 0 ? (
          <p className="text-center text-gray-600 col-span-full">هیچ پست وبلاگی یافت نشد.</p>
        ) : (
          posts.map((post) => (
                <div key={post.sys.id} className="bg-white border border-gray-200 rounded-xl shadow-md overflow-hidden transform transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 group flex flex-col">
              {post.fields.thumbnail && (
                <div className="relative w-full aspect-video">
                  <Image
                    src={`https:${post.fields.thumbnail.fields.file.url}`}
                    alt={post.fields.title}
                    fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    style={{ objectFit: 'cover' }}
                        className="transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="p-6 flex flex-col flex-grow">
                    <h2 className="text-xl md:text-2xl font-bold mb-3 leading-tight">
                  <Link href={`/blog/${post.fields.slug}`} className="text-gray-900 hover:text-emerald-600 transition-colors duration-200">
                    {post.fields.title}
                  </Link>
                </h2>
                    <p className="text-gray-600 text-sm mb-4 font-medium">
                      نویسنده: <span className="text-emerald-700">{post.fields.author}</span> | تاریخ: {new Date(post.sys.createdAt).toLocaleDateString('fa-IR')}
                </p>
                    {/* Tags/Categories Section */}
                    {(post.fields.categories && post.fields.categories.length > 0) || (post.fields.tags && post.fields.tags.length > 0) ? (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.fields.categories?.map(cat => (
                          <span key={cat} className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                            {cat}
                          </span>
                        ))}
                        {post.fields.tags?.map(tag => (
                          <span key={tag} className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                    ) : null}

                    <p className="text-gray-700 text-base mb-5 flex-grow leading-relaxed">{post.fields.excerpt}</p>
                    <Link href={`/blog/${post.fields.slug}`} className="mt-auto inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 self-end transition-colors duration-200">
                      ادامه مطلب &larr;
                </Link>
              </div>
            </div>
          ))
        )}
      </div>

          {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center space-x-2 mt-8">
          {currentPage > 1 && (
                <Link href={`/blog?page=${currentPage - 1}${searchTerm ? `&query=${searchTerm}` : ''}${selectedCategories.map(cat => `&category=${cat}`).join('')}${selectedTags.map(tag => `&tag=${tag}`).join('')}`} className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors duration-200" aria-label="صفحه قبلی">
              قبلی
            </Link>
          )}
              {generatePageNumbers(currentPage, totalPages).map((page, i) => (
                page === '...' ? (
                  <span key={i} className="px-4 py-2 text-gray-700" aria-hidden="true">...</span>
                ) : (
            <Link
              key={i}
                    href={`/blog?page=${page}${searchTerm ? `&query=${searchTerm}` : ''}${selectedCategories.map(cat => `&category=${cat}`).join('')}${selectedTags.map(tag => `&tag=${tag}`).join('')}`}
                    className={`px-4 py-2 rounded-md ${currentPage === page ? 'bg-emerald-600 text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                    {...(currentPage === page && { 'aria-current': 'page' })}
            >
                    {page}
            </Link>
                )
          ))}
          {currentPage < totalPages && (
                <Link href={`/blog?page=${currentPage + 1}${searchTerm ? `&query=${searchTerm}` : ''}${selectedCategories.map(cat => `&category=${cat}`).join('')}${selectedTags.map(tag => `&tag=${tag}`).join('')}`} className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors duration-200" aria-label="صفحه بعدی">
              بعدی
            </Link>
          )}
        </div>
      )}
        </section>
      </div>
    </main>
  );
}
