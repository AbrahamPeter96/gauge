import React from 'react';
import Link from 'next/link';
import blogData from '../../../../data/government/blogsResources/blogA-content.json';

// Type definitions
interface BlogContent {
  slug: string;
  meta: {
    title: string;
    description: string;
  };
  hero: {
    category: string;
    title: string;
    author: string;
    date: string;
    imageSrc: string;
    imageAlt: string;
  };
  introduction: {
    content: string;
  };
  overview: {
    title: string;
    paragraphs: string[];
    highlightedParagraph: string;
  };
  process: {
    title: string;
    paragraphs: string[];
    videoAnimation: {
      label: string;
    };
  };
  results: {
    title: string;
    content: string;
    videoAnimations: Array<{
      title: string;
      label: string;
    }>;
    cycleTwoResults: {
      title: string;
      content: string;
      videoAnimations: Array<{
        title: string;
        label: string;
      }>;
    };
  };
  discussion: {
    title: string;
    paragraphs: string[];
    videoAnimations: Array<{
      title: string;
      label: string;
    }>;
  };
  about: {
    title: string;
    paragraphs: string[];
  };
  callToAction: {
    title: string;
    buttons: Array<{
      text: string;
      type: string;
    }>;
  };
}

// Main Blog Page Component 
export default function BlogAPage() {
    const content: BlogContent = blogData.blogContent;
    return (
        <div className="bg-black min-h-screen text-white"> 
            
            {/* Navigation Header */}
            <nav className="bg-black border-b border-gray-800 sticky top-0 z-50">
                <div className="container mx-auto px-6 max-w-7xl">
                    <div className="flex items-center justify-between h-16">
                        <Link href="/" className="text-2xl font-bold text-white">
                            Scale
                        </Link>
                        <div className="hidden md:flex items-center space-x-8">
                            <Link href="/products" className="text-gray-400 hover:text-white">Products</Link>
                            <Link href="/government" className="text-gray-400 hover:text-white">Government</Link>
                            <Link href="/company" className="text-gray-400 hover:text-white">Company</Link>
                            <Link href="/resources" className="text-gray-400 hover:text-white">Resources</Link>
                            <Link href="/blog" className="text-gray-400 hover:text-white">Blog</Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Blog Header */}
            <div className="bg-black py-4">
                <div className="container mx-auto px-6 max-w-7xl">
                    <div className="flex items-center justify-between">
                        <Link href="/blog" className="text-lg font-semibold text-white hover:text-gray-300">
                            Blog
                        </Link>
                        <div className="flex items-center space-x-4">
                            {/* Facebook Icon */}
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                                </svg>
                            </a>
                            {/* Twitter Icon */}
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                                </svg>
                            </a>
                            {/* LinkedIn Icon */}
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                                </svg>
                            </a>
                        </div>
                    </div>
                    {/* Bottom border line with padding */}
                    <div className="border-b border-gray-800 mt-4 mx-6"></div>
                </div>
            </div>

            {/* Blog Hero Section */}
            <header className="pt-12 pb-8">
                <div className="container mx-auto px-6 max-w-4xl">
                    {/* Product Label */}
                    <p className="text-lg font-normal text-purple-800 mb-4">
                        {content.hero.category}
                    </p>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-white">
                        {content.hero.title}
                    </h1>
                    
                    {/* Author and Date */}
                    <div className="flex items-center space-x-4 text-gray-400 mb-8">
                        <span>By {content.hero.author}</span>
                        <span>•</span>
                        <span>{content.hero.date}</span>
                    </div>
                </div>
            </header>

            {/* Featured Image */}
            <div className="container mx-auto px-6 max-w-4xl mb-12">
                <img 
                    src={content.hero.imageSrc} 
                    alt={content.hero.imageAlt} 
                    className="w-full h-auto rounded-lg shadow-lg"
                />
            </div>
            
            {/* Blog Body Content */}
            <main className="container mx-auto px-6 max-w-3xl pb-20">
                
                {/* Introduction */}
                <div className="prose prose-lg max-w-none mb-12">
                    <p className="text-xl text-gray-300 leading-relaxed mb-8">
                        {content.introduction.content}
                    </p>
                </div>

                {/* Overview Section */}
                <section className="mb-12">
                    <h2 className="text-3xl font-bold text-white mb-6">{content.overview.title}</h2>
                    {content.overview.paragraphs.map((paragraph, index) => (
                        <p key={index} className="text-lg text-gray-300 leading-relaxed mb-6">
                            {paragraph}
                        </p>
                    ))}
                    
                    <div className="border-l-4 border-blue-900 pl-6 mb-6">
                        <p className="text-lg text-gray-300 leading-relaxed">
                            {content.overview.highlightedParagraph}
                        </p>
                    </div>
                </section>

                {/* The Process Section */}
                <section className="mb-12">
                    <h2 className="text-3xl font-bold text-white mb-6">{content.process.title}</h2>
                    {content.process.paragraphs.slice(0, 1).map((paragraph, index) => (
                        <p key={index} className="text-lg text-gray-300 leading-relaxed mb-6">
                            {paragraph}
                        </p>
                    ))}
                    
                    {/* Video Animation Placeholder */}
                    <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 mb-8">
                        <div className="aspect-video bg-gray-800 rounded-lg flex items-center justify-center mb-4">
                            <span className="text-gray-400 text-lg">Video Animation</span>
                        </div>
                        <p className="text-sm text-gray-400 italic">
                            {content.process.videoAnimation.label}
                        </p>
                    </div>
                    
                    {content.process.paragraphs.slice(1).map((paragraph, index) => (
                        <p key={index + 1} className="text-lg text-gray-300 leading-relaxed mb-6">
                            {paragraph}
                        </p>
                    ))}
                </section>

                {/* Results Section */}
                <section className="mb-12">
                    <h2 className="text-3xl font-bold text-white mb-6">{content.results.title}</h2>
                    <p className="text-lg text-gray-300 leading-relaxed mb-6">
                        {content.results.content}
                    </p>
                    
                    {/* Video Animations */}
                    {content.results.videoAnimations.map((video, index) => (
                        <div key={index} className="bg-gray-900 border border-gray-700 rounded-lg p-6 mb-6">
                            <div className="aspect-video bg-gray-800 rounded-lg flex items-center justify-center mb-4">
                                <span className="text-gray-400 text-lg">{video.title}</span>
                            </div>
                            <p className="text-sm text-gray-400 italic">
                                {video.label}
                            </p>
                        </div>
                    ))}

                    {/* Cycle Two Results */}
                    <h3 className="text-2xl font-semibold text-white mb-6">{content.results.cycleTwoResults.title}</h3>
                    <p className="text-lg text-gray-300 leading-relaxed mb-6">
                        {content.results.cycleTwoResults.content}
                    </p>
                    
                    {/* Cycle Two Video Animations */}
                    {content.results.cycleTwoResults.videoAnimations.map((video, index) => (
                        <div key={index} className="bg-gray-900 border border-gray-700 rounded-lg p-6 mb-6">
                            <div className="aspect-video bg-gray-800 rounded-lg flex items-center justify-center mb-4">
                                <span className="text-gray-400 text-lg">{video.title}</span>
                            </div>
                            <p className="text-sm text-gray-400 italic">
                                {video.label}
                            </p>
                        </div>
                    ))}
                </section>

                {/* Discussion Section */}
                <section className="mb-12">
                    <h2 className="text-3xl font-bold text-white mb-6">{content.discussion.title}</h2>
                    {content.discussion.paragraphs.slice(0, 2).map((paragraph, index) => (
                        <p key={index} className="text-lg text-gray-300 leading-relaxed mb-6">
                            {paragraph}
                        </p>
                    ))}
                    
                    {/* Discussion Video Animations */}
                    {content.discussion.videoAnimations.map((video, index) => (
                        <div key={index} className="bg-gray-900 border border-gray-700 rounded-lg p-6 mb-8">
                            <div className="aspect-video bg-gray-800 rounded-lg flex items-center justify-center mb-4">
                                <span className="text-gray-400 text-lg">{video.title}</span>
                            </div>
                            <p className="text-sm text-gray-400 italic">
                                {video.label}
                            </p>
                        </div>
                    ))}
                    
                    {content.discussion.paragraphs.slice(2).map((paragraph, index) => (
                        <p key={index + 2} className="text-lg text-gray-300 leading-relaxed mb-6">
                            {paragraph}
                        </p>
                    ))}
                </section>

                {/* About Scale AI */}
                <section className="mb-12">
                    <h2 className="text-3xl font-bold text-white mb-6">{content.about.title}</h2>
                    {content.about.paragraphs.map((paragraph, index) => (
                        <p key={index} className="text-lg text-gray-300 leading-relaxed mb-6">
                            {paragraph.includes('https://') ? (
                                <>
                                    {paragraph.split('https://')[0]}
                                    <a href={`https://${paragraph.split('https://')[1]}`} className="text-blue-400 hover:text-blue-300 underline">
                                        https://{paragraph.split('https://')[1]}
                                    </a>
                                </>
                            ) : (
                                paragraph
                            )}
                        </p>
                    ))}
                </section>
            </main>

            {/* Call to Action Section */}
            <section className="bg-black py-20 text-center">
                <div className="container mx-auto px-6 max-w-4xl">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white leading-tight mb-12">
                        {content.callToAction.title}
                    </h2>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        {content.callToAction.buttons.map((button, index) => (
                            <button 
                                key={index}
                                className={
                                    button.type === 'primary' 
                                        ? "bg-white text-black px-8 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors"
                                        : "bg-transparent border border-white text-white px-8 py-3 rounded-full font-medium hover:bg-white hover:text-black transition-colors"
                                }
                            >
                                {button.text}
                            </button>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
