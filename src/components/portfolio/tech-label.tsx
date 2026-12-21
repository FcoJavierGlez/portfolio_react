import { AngularIcon, AngularMaterialIcon, BootstrapIcon, DockerIcon, JwtIcon, MongoDBIcon, NestJsIcon, NodemailerIcon, PostgreSQLIcon, ReactIcon, SwaggerIcon, TailwindIcon, TypeScriptIcon } from "./brand-icons";


interface Props {
    techName: string;
}

const getTechIcon = (tech: string) => {
    const globalClassName = 'h-[1rem] w-[1rem]';
    const techName = tech.toLocaleLowerCase();
    
    switch (true) {
        case /^angular \d+$/.test(techName): 
            return (
                {
                    bgColor: 'angular',
                    icon: (<AngularIcon className={globalClassName}/>)
                }
            );
        case /^angular material$/.test(techName): 
            return (
                {
                    bgColor: 'angular_material',
                    icon: (<AngularMaterialIcon className={globalClassName}/>)
                }
            );
        case /^type\s?script/.test(techName): 
            return (
                {
                    bgColor: 'typescript',
                    icon: (<TypeScriptIcon className={globalClassName}/>)
                }
            );
        case /^bootstrap(\s\d+)?/.test(techName): 
            return (
                {
                    bgColor: 'bootstrap',
                    icon: (<BootstrapIcon className={globalClassName}/>)
                }
            );
        case /^mongodb$/.test(techName): 
            return (
                {
                    bgColor: 'mongodb',
                    icon: (<MongoDBIcon className={globalClassName}/>)
                }
            );
        case /^tailwind/.test(techName): 
            return (
                {
                    bgColor: 'tailwind',
                    icon: (<TailwindIcon className={globalClassName}/>)
                }
            );
        case /^react(\s\d+)?$/.test(techName): 
            return (
                {
                    bgColor: 'react',
                    icon: (<ReactIcon className={globalClassName}/>)
                }
            );
        case /^nestjs$/.test(techName): 
            return (
                {
                    bgColor: 'nestjs',
                    icon: (<NestJsIcon className={globalClassName}/>)
                }
            );
        case /^docker$/.test(techName): 
            return (
                {
                    bgColor: 'docker',
                    icon: (<DockerIcon className={globalClassName}/>)
                }
            );
        case /^postgresql$/.test(techName): 
            return (
                {
                    bgColor: 'postgresql',
                    icon: (<PostgreSQLIcon className={globalClassName}/>)
                }
            );
        case /^jwt$/.test(techName): 
            return (
                {
                    bgColor: 'jwt',
                    icon: (<JwtIcon className={globalClassName}/>)
                }
            );
        case /^nodemailer$/.test(techName): 
            return (
                {
                    bgColor: 'nodemailer',
                    icon: (<NodemailerIcon className={globalClassName}/>)
                }
            );
        case /^swagger$/.test(techName): 
            return (
                {
                    bgColor: 'swagger',
                    icon: (<SwaggerIcon className={globalClassName}/>)
                }
            );

        default:
            return (
                {
                    bgColor: 'bg-accent',
                    icon: (<></>)
                }
            )
    }
}

export const TechLabel = ( { techName }: Props ) => {
  return (
    <li
        key={techName}
        className={
            `flex flex-wrap items-center gap-2 rounded-md px-2 py-0.5 font-mono text-base font-medium text-white ${getTechIcon(techName)?.bgColor}`
        }
        >
        { getTechIcon(techName)?.icon }
        {techName}
    </li>
  )
}
