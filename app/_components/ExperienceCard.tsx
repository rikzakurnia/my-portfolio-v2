import Image from 'next/image';
import { Experience } from '../_types/experience';

export interface ExperienceCardProps {
  experience: Experience;
  isLast: boolean;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({ experience, isLast }) => {
  return (
    <div className="relative flex items-start">
      {/* TIMELINE COLUMN */}
      <div className="flex flex-col items-center mr-6">
        {/* LOGO CONTAINER */}
        <div className="flex-shrink-0 bg-white rounded-full shadow-md w-16 h-16 flex items-center justify-center overflow-hidden border border-slate-100">
          <Image
            src={experience.companyLogo}
            alt={`${experience.company} logo`}
            width={56}  // matches w-14
            height={56} // matches h-14
            className="object-contain rounded-full"
          />
        </div>

        {/* VERTICAL LINE */}
        {/* We use 'flex-grow' to ensure the line fills the space between logos */}
        {!isLast && (
          <div className="w-px flex-grow bg-slate-300 my-2 min-h-[2rem]"></div>
        )}
      </div>

      {/* CONTENT CARD */}
      <div className="bg-white p-6 rounded-lg shadow-md w-full mb-8 hover:shadow-lg transition-shadow duration-300">
        <h3 className="text-xl font-bold text-slate-800">{experience.jobTitle}</h3>
        <p className="text-md text-slate-600 font-semibold">{experience.company}</p>
        <p className="text-sm text-slate-500 mb-4 italic">{experience.duration}</p>
        
        <p className="text-slate-700 text-base text-justify leading-relaxed whitespace-pre-line">
          {experience.description}
        </p>
      </div>
    </div>
  );
};

export default ExperienceCard;