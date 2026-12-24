import { useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { pick } from '../../data/projects';
import { fetchLatestReleaseVersion } from '../../utils/githubApi';

/** Proje durum etiketi; `releaseRepo` olan projelerde son release sürümünü ekler. */
const ProjectStatus = ({ project }) => {
  const { isTurkish } = useLanguage();
  const { releaseRepo } = project;
  const [release, setRelease] = useState(null);

  useEffect(() => {
    if (!releaseRepo) return undefined;

    let active = true;
    fetchLatestReleaseVersion(releaseRepo).then((version) => {
      if (active && version) setRelease({ repo: releaseRepo, version });
    });
    return () => {
      active = false;
    };
  }, [releaseRepo]);

  const label = pick(project.status, isTurkish);
  // Proje detayları arasında geçerken önceki projenin sürümü görünmesin.
  return release && release.repo === releaseRepo ? `${label} · v${release.version}` : label;
};

export default ProjectStatus;
