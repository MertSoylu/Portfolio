import { useLanguage } from '../context/LanguageContext';
import SpecialtyPageLayout from '../components/SpecialtyPageLayout';
import ProjectShowcase from '../components/project/ProjectShowcase';
import { projectsByCategory } from '../data/projects';

const WebDevPage = () => {
  const { isTurkish } = useLanguage();
  const projects = projectsByCategory('Web');

  return (
    <SpecialtyPageLayout
      routePath="/web"
      kicker="~/web"
      title={isTurkish ? 'Web projeleri' : 'Web projects'}
      subtitle={
        isTurkish
          ? 'JavaScript ve Next.js ile geliştirdiğim, yayında olan projeler. Neyi neden seçtiğimi proje detaylarında anlattım.'
          : 'Projects I built with JavaScript and Next.js, all running live. The project details explain what I chose and why.'
      }
    >
      <div className="space-y-6">
        {projects.map((project, index) => (
          <ProjectShowcase key={project.id} project={project} eager={index === 0} />
        ))}
      </div>
    </SpecialtyPageLayout>
  );
};

export default WebDevPage;
