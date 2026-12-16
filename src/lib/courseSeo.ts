import { courses, subjectLabel, type Course } from "../data/courses";
import { ORGANIZATION_ID, breadcrumbs, pageSeo, pageUrl, type PageSeo } from "./seo";

export function courseSeo(course: Course): PageSeo {
  const path = `/courses/${course.id}`;
  return {
    path,
    title: {
      en: `${course.title.en} in Cuttack | Ganita Chatasali`,
      od: `${course.title.od}, କଟକ | ଗଣିତ ଚଟଶାଳୀ`,
    },
    description: {
      en: course.seoDescription,
      od: `${course.target.od}: ${course.description.od} ଗଣିତ ଚଟଶାଳୀ, ତ୍ରିଶୁଳିଆ, କଟକ।`,
    },
    // Fees, ratings and start dates are left out because the centre does not publish them.
    schema: (base) => [
      {
        "@type": "Course",
        name: course.title.en,
        description: course.seoDescription,
        url: pageUrl(path, base),
        educationalLevel: course.target.en,
        about: course.subjects.map((subject) => subjectLabel(subject).en),
        provider: { "@id": ORGANIZATION_ID, "@type": "EducationalOrganization", name: "Ganita Chatasali", url: pageUrl("/", base) },
      },
      breadcrumbs(
        [
          { name: "Home", path: "/" },
          { name: course.title.en, path },
        ],
        base,
      ),
    ],
  };
}

/** Every address that gets its own HTML file at build time. */
export function allPages(): PageSeo[] {
  return [...Object.values(pageSeo), ...courses.map(courseSeo)];
}
