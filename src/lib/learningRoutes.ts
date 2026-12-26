import routes from './learning-routes.json';
import { publishedLessonSlugs } from '../data/information-programming/course';

export function getLearningRoutes(): string[] {
  return [...new Set([
    ...routes,
    ...[...publishedLessonSlugs].map((slug) => '/learn/information/programming/' + slug),
  ])].sort();
}
