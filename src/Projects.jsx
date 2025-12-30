// Import the custom hook for fetching projects
import { useFetchProjects } from './fetchProjects';

const Projects = () => {
    const { loading, projects } = useFetchProjects();
    //console.log(loading, projects);

    if (loading) {
        return (
            <section className='projects'>
                <h2>Loading...</h2>
            </section>
        );
    }

    return (
        <section className='projects'>
            <div className='title'>
                <h2>
                    sebas silva <span className='highlight-span'>projects</span>
                </h2>
                <div className='title-underline title-underline-mod'></div>
                <p className='special-text'>
                    List of Projects made with React + Vite using all the theory about hooks and the special features that React can offer.
                </p>
            </div>

            <div className='projects-center'>
                {/* CONSTRUCTING THE COMPONENTS - PROJECTS */}
                {projects.map((project) => {
                    const { id, img, url, title } = project;
                    return (
                        // LINK FOR THE PROJECT
                        <a
                            key={id}
                            href={url}
                            target='_blank'
                            rel='npreferrer'
                            className='project'>
                            {/* IMAGE OF THE PROJECT */}
                            <img
                                src={img}
                                alt={title}
                                className='img'
                            />
                            {/* TITLE OF THE PROJECT */}
                            <h5>{title}</h5>
                        </a>
                    );
                })}
            </div>
        </section>
    );
};
export default Projects;
