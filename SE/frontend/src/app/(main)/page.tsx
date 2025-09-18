import { redirect } from 'next/navigation';

export default function MainPage() {
  // Redirect to the projects page by default
  redirect('/project');
  
  // This return is needed to make TypeScript happy, but won't be rendered
  return null;
}