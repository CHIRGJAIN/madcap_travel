import { destinations, packages, testimonials, blogs, services, offers } from "@/data/mock";
import type { Destination, TourPackage, Testimonial, Blog, ServiceItem } from "@/data/mock";

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function getDestinations(): Promise<Destination[]> {
  await delay(300);
  return destinations;
}

export async function getPackages(filters?: {
  destination?: string;
  type?: string;
  minDays?: number;
  maxDays?: number;
  search?: string;
  sort?: string;
}): Promise<TourPackage[]> {
  await delay(400);
  let result = [...packages];

  if (filters?.destination) {
    result = result.filter(p => p.destination === filters.destination);
  }
  if (filters?.type) {
    result = result.filter(p => p.type === filters.type);
  }
  if (filters?.minDays) {
    result = result.filter(p => p.duration.days >= filters.minDays!);
  }
  if (filters?.maxDays) {
    result = result.filter(p => p.duration.days <= filters.maxDays!);
  }
  if (filters?.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.highlights.some(h => h.toLowerCase().includes(q))
    );
  }
  if (filters?.sort === "duration") {
    result.sort((a, b) => a.duration.days - b.duration.days);
  } else if (filters?.sort === "rating") {
    result.sort((a, b) => b.rating - a.rating);
  }

  return result;
}

export async function getPackageById(id: string): Promise<TourPackage | undefined> {
  await delay(300);
  return packages.find(p => p.id === id);
}

export async function getTestimonials(): Promise<Testimonial[]> {
  await delay(200);
  return testimonials;
}

export async function getBlogs(): Promise<Blog[]> {
  await delay(300);
  return blogs;
}

export async function getBlogBySlug(slug: string): Promise<Blog | undefined> {
  await delay(200);
  return blogs.find(b => b.slug === slug);
}

export async function getServices(): Promise<ServiceItem[]> {
  await delay(200);
  return services;
}

export function getOffers() {
  return offers;
}

export async function submitContactForm(data: Record<string, string>): Promise<{ success: boolean }> {
  await delay(1200);
  console.log("Contact form submitted:", data);
  return { success: true };
}

export async function subscribeNewsletter(email: string): Promise<{ success: boolean }> {
  await delay(800);
  console.log("Newsletter subscription:", email);
  return { success: true };
}
