require('dotenv').config();

const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Application = require('./models/Application');

const sampleApplications = [
  {
    company: 'Figma',
    role: 'Senior Product Designer',
    status: 'Wishlist',
    location: 'Remote',
    jobLink: 'https://www.figma.com/careers/',
    appliedDate: new Date('2026-12-02'),
    notes: 'Strong fit for design systems work; tailor portfolio before applying.',
  },
  {
    company: 'Stripe',
    role: 'Backend Software Engineer',
    status: 'Applied',
    location: 'San Francisco, CA',
    jobLink: 'https://stripe.com/jobs',
    appliedDate: new Date('2026-11-18'),
    followUpDate: new Date('2026-11-27'),
    notes: 'Applied through the company careers page. Emphasize payment API experience.',
  },
  {
    company: 'Shopify',
    role: 'Frontend Developer',
    status: 'Applied',
    location: 'Remote',
    jobLink: 'https://www.shopify.com/careers',
    appliedDate: new Date('2026-11-24'),
    notes: 'Submitted resume and portfolio; role mentions React and accessibility.',
  },
  {
    company: 'Linear',
    role: 'Product Engineer',
    status: 'Interview',
    location: 'Remote',
    jobLink: 'https://linear.app/careers',
    appliedDate: new Date('2026-10-29'),
    followUpDate: new Date('2026-12-16'),
    notes: 'Technical interview scheduled. Review product architecture and UX decisions.',
  },
  {
    company: 'GitLab',
    role: 'Full Stack Engineer',
    status: 'Offer',
    location: 'Remote',
    jobLink: 'https://about.gitlab.com/jobs/',
    appliedDate: new Date('2026-10-12'),
    notes: 'Offer received; compare benefits and clarify the start date.',
  },
  {
    company: 'Canva',
    role: 'UI Engineer',
    status: 'Rejected',
    location: 'Sydney, Australia',
    jobLink: 'https://www.canva.com/careers/',
    appliedDate: new Date('2026-09-21'),
    notes: 'Received a rejection after the first interview. Keep feedback for future roles.',
  },
  {
    company: 'Notion',
    role: 'Software Engineer, Platform',
    status: 'Wishlist',
    location: 'New York, NY',
    jobLink: 'https://www.notion.so/careers',
    appliedDate: new Date('2026-12-08'),
    notes: "Follow the team's recent product updates before applying.",
  },
  {
    company: 'Datadog',
    role: 'Developer Advocate',
    status: 'Interview',
    location: 'Boston, MA',
    jobLink: 'https://careers.datadoghq.com/',
    appliedDate: new Date('2026-11-03'),
    followUpDate: new Date('2026-12-18'),
    notes: 'Hiring manager screen completed; prepare a short observability demo.',
  },
];

async function seed() {
  try {
    await connectDB();
    await Application.deleteMany({});
    const insertedApplications = await Application.insertMany(sampleApplications);
    console.log(`Inserted ${insertedApplications.length} job applications.`);
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  }
}

seed().catch((error) => {
  console.error('Unable to seed job applications:', error);
  process.exitCode = 1;
});
