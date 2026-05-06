/**
 * Test data for admin coach management.
 * Store test data separately to ensure maintainability and reusability.
 */

export interface CoachData {
  fullName: string;
  email: string;
  password: string;
  profilePictureUrl: string;
  portfolioUrl: string;
  experienceYears: string;
  currentJobTitle: string;
  bio: string;
}

export const NEW_COACH_DATA: CoachData = {
  fullName: 'Maltye-Karstan1',
  email: 'khiem21@gmail.com',
  password: '12345678',
  profilePictureUrl:
    'https://media.licdn.com/dms/image/v2/D4D03AQGN4JF-A8x1yg/profile-displayphoto-crop_800_800/B4DZyhe7tzJ4AM-/0/1772235767819?e=1779926400&v=beta&t=O0GEgddtm7iOQ0Dnfogfs06zxiA0uJ1AXyFKRggWRBM',
  portfolioUrl: 'https://www.linkedin.com/in/malte-karstan/',
  experienceYears: '5',
  currentJobTitle: 'Senior Developer Back End',
  bio: 'As a founder and strategic expert, Malte Karstan has dedicated much of his career to decoding the challenges of e-commerce and market acceleration. He focuses on building high-performance Back-end platforms where system stability and integrity are paramount. Malte prioritizes Go to solve problems regarding concurrency and massive load capacities, while utilizing the flexibility of Python to develop core services and data-driven insights. His vision is to create systems that not only operate seamlessly today but are also future-proofed for the age of Agentic AI. For Malte, technology is the ultimate tool to realize revenue commitments, and he achieves this by ensuring every component within a microservices architecture is optimized to the highest degree.',
};

export const COACH_SUCCESS_MESSAGES = {
  created: 'Coach created successfully!',
};
