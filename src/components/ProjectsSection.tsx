'use client';

import { useState } from 'react';
// models
import { OpenedModal, ProjectProps } from '@models/layout';
// hooks
import { useTranslation } from '@i18n/index';
// components
import CheckoutImage from '@assets/CheckoutAPP.jpeg';
import LumenImage from '@assets/LumenAPP.jpeg';
import ManagerImage from '@assets/ManagerAPP.png';
import { ProjectDetails } from './ModalContent';
import Modal from './Modal';
import ProjectsCarousel from './ProjectsCarousel';

const projects: ProjectProps[] = [
  {
    titleKey: 'projects.lumen.title',
    tagsKey: 'projects.lumen.tags',
    thumbnail: LumenImage,
    name: 'lumen',
    description: 'projects.lumen.description',
    url: 'https://lumen.bmawebdev.ro/',
    ctaTextKey: 'projects.find_more',
  },
  {
    titleKey: 'projects.manager.title',
    tagsKey: 'projects.manager.tags',
    thumbnail: ManagerImage,
    name: 'manager',
    description: 'projects.manager.description',
  },
  {
    titleKey: 'projects.checkout.title',
    tagsKey: 'projects.checkout.tags',
    thumbnail: CheckoutImage,
    name: 'checkout',
    description: 'projects.checkout.description',
    url: 'https://www.bitdefender.com/nl-nl/consumer/individual',
    ctaTextKey: 'projects.test_it',
  },
];

export default function ProjectsSection() {
  const { t } = useTranslation();

  const [openedModal, setOpenedModal] = useState<OpenedModal>(null);

  const closeModal = () => setOpenedModal(null);

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">
              {t('projects.label')}
            </h2>
            <h3 className="text-slate-100 text-4xl font-bold">
              {t('projects.title')}
            </h3>
          </div>
          {/* <button className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors font-medium">
            {t('projects.viewAll')}{' '}
            <span className="material-symbols-outlined">north_east</span>
          </button> */}
        </div>

        <ProjectsCarousel
          projects={projects}
          isPaused={openedModal !== null}
          onOpen={setOpenedModal}
        />

        {projects.map((project) => (
          <Modal
            key={project.titleKey}
            isOpen={openedModal === project.name}
            closeModal={closeModal}
            modalContentClassname="p-0!"
            isCentered
            size="5xl"
          >
            <ProjectDetails project={project} />
          </Modal>
        ))}
      </div>
    </section>
  );
}
