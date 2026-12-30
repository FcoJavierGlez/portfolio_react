import { AngularIcon, AngularMaterialIcon, BootstrapIcon, DockerIcon, JwtIcon, MongoDBIcon, NestJsIcon, NodemailerIcon, PostgreSQLIcon, ReactIcon, ShadCNIcon, SonnerIcon, SwaggerIcon, TailwindIcon, TanStackIcon, TypeScriptIcon, ZustandIcon } from "./brand-icons";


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
                    bgColor: techName.replaceAll(" ", "_"),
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
                    bgColor: techName,
                    icon: (<MongoDBIcon className={globalClassName}/>)
                }
            );
        case /^tailwind/.test(techName): 
            return (
                {
                    bgColor: techName.replaceAll(" ", "_"),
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
        case /^shadcn/.test(techName): 
            return (
                {
                    bgColor: techName,
                    icon: (<ShadCNIcon className={globalClassName}/>)
                }
            );
        case /^tanstack/.test(techName): 
            return (
                {
                    bgColor: techName,
                    icon: (<TanStackIcon className={globalClassName}/>)
                }
            );
        case /^sonner/.test(techName): 
            return (
                {
                    bgColor: techName,
                    icon: (<SonnerIcon className={globalClassName}/>)
                }
            );
        case /^zustand/.test(techName): 
            return (
                {
                    bgColor: techName,
                    icon: (<ZustandIcon className={globalClassName}/>)
                }
            );
        case /^nestjs$/.test(techName): 
            return (
                {
                    bgColor: techName,
                    icon: (<NestJsIcon className={globalClassName}/>)
                }
            );
        case /^docker$/.test(techName): 
            return (
                {
                    bgColor: techName,
                    icon: (<DockerIcon className={globalClassName}/>)
                }
            );
        case /^postgresql$/.test(techName): 
            return (
                {
                    bgColor: techName,
                    icon: (<PostgreSQLIcon className={globalClassName}/>)
                }
            );
        case /^jwt$/.test(techName): 
            return (
                {
                    bgColor: techName,
                    icon: (<JwtIcon className={globalClassName}/>)
                }
            );
        case /^nodemailer$/.test(techName): 
            return (
                {
                    bgColor: techName,
                    icon: (<NodemailerIcon className={globalClassName}/>)
                }
            );
        case /^swagger$/.test(techName): 
            return (
                {
                    bgColor: techName,
                    icon: (<SwaggerIcon className={globalClassName}/>)
                }
            );

        default:
            return (
                {
                    bgColor: techName.replaceAll(" ", "_"),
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
            `flex flex-wrap items-center gap-2 rounded-md px-2 py-0.5 font-mono text-sm font-medium text-white ${getTechIcon(techName)?.bgColor}`
        }
        >
        { getTechIcon(techName)?.icon }
        {techName}
    </li>
  )
}
