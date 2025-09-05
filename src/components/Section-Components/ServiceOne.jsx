import Image from "../Image"
import ImagePath1 from "../../assets/features/feature-1.png"
import ImagePath2 from "../../assets/features/feature-2.png"
import ContentComponents from "../ContentComponents"
import List from "../List"
import ListItems from "../ListItems"
import SVG from "../svg"

export const ServiceOne = () => {
  return (
    <section className="bg-gray-50 dark:bg-gray-800">
            <div className="max-w-screen-xl px-4 py-8 mx-auto space-y-12 lg:space-y-20 lg:py-24 lg:px-6">

                {/* <!-- Sub Service 1 --> */}
                <div className="items-center gap-8 lg:grid lg:grid-cols-2 xl:gap-16">
                    <div className="text-gray-500 sm:text-lg dark:text-gray-400">
                        
                        <ContentComponents  title="Work with tools you already use" titleClassName="mb-4 text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white" 
                        descClassName="mb-8 font-light lg:text-xl"
                        description="Deliver great service experiences fast - without the complexity of traditional ITSM solutions. Accelerate critical development work, eliminate toil, and deploy changes with ease."
                        shortTitle="Deliver great service experiences fast - without the complexity of traditional ITSM solutions."
                        > 
                        <List>
                            <ListItems text="Continuous integration and deployment"> <SVG className="flex-shrink-0 w-5 h-5 text-purple-500 dark:text-purple-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path> </SVG> </ListItems>

                            <ListItems text="Development workflow"> <SVG className="flex-shrink-0 w-5 h-5 text-purple-500 dark:text-purple-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path> </SVG> </ListItems>

                            <ListItems text="Knowledge management"> <SVG className="flex-shrink-0 w-5 h-5 text-purple-500 dark:text-purple-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path> </SVG> </ListItems>
                        </List>
                        </ContentComponents>
                    </div>
                    <Image className="hidden w-full mb-4 rounded-lg lg:mb-0 lg:flex" src={ImagePath1} alt="dashboard feature image"/>
                </div>

                {/* <!-- Sub Service 2 --> */}
                <div className="items-center gap-8 lg:grid lg:grid-cols-2 xl:gap-16">
                    <Image className="hidden w-full mb-4 rounded-lg lg:mb-0 lg:flex" src={ImagePath2} alt="feature image 2"/>
                    <div className="text-gray-500 sm:text-lg dark:text-gray-400">
                        
                        <ContentComponents  title="We invest in the world’s potential" titleClassName="mb-4 text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white" 
                        descClassName="mb-8 font-light lg:text-xl"
                        description=" Deliver great service experiences fast - without the complexity of traditional ITSM solutions. Accelerate critical development work, eliminate toil, and deploy changes with ease."
                        shortTitle="Deliver great service experiences fast - without the complexity of traditional ITSM solutions."
                        > 
                        <List>
                            <ListItems text="Dynamic reports and dashboards"> <SVG className="flex-shrink-0 w-5 h-5 text-purple-500 dark:text-purple-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path> </SVG> </ListItems>

                            <ListItems text="Templates for everyone"> <SVG className="flex-shrink-0 w-5 h-5 text-purple-500 dark:text-purple-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path> </SVG> </ListItems>

                            <ListItems text="Development workflow"> <SVG className="flex-shrink-0 w-5 h-5 text-purple-500 dark:text-purple-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path> </SVG> </ListItems>

                            <ListItems text="Limitless business automation"> <SVG className="flex-shrink-0 w-5 h-5 text-purple-500 dark:text-purple-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path> </SVG> </ListItems>
                            <ListItems text="Knowledge management"> <SVG className="flex-shrink-0 w-5 h-5 text-purple-500 dark:text-purple-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path> </SVG> </ListItems>
                        </List>
                        </ContentComponents>
                    </div>
                </div>
            </div>
        </section>
  )
}
