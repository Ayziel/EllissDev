import SanotasImg from '@assets/images/Sanotas.png'
import ThesisImg from '@assets/images/Thesis.png'
import GhostBallImg from '@assets/images/GhostBall.png'
import ShooterWebImg from '@assets/images/ShooterWeb.png'
import GhostGameImg from '@assets/images/GhostGame.png'
import MovieWebImg from '@assets/images/MovieWeb.png'
import TicTacToeWebImg from '@assets/images/TicTacToeWeb.png'
import FoodWebImg from '@assets/images/FoodWeb.jpg'
import TodoImg from '@assets/images/todo.png'

export interface Project {
    title: string
    description: string
    image: string
    link: string
    tags: string[]
    /** 'all' = shown everywhere, 'pc' = hidden on mobile, 'sp' = hidden on desktop */
    visibility: 'all' | 'pc' | 'sp'
}

export const projectsAbove: Project[] = [
    {
        title: 'Travel',
        description: 'Travel assistant Website',
        image: SanotasImg,
        link: 'https://monumental-halva-5a6f06.netlify.app/',
        tags: ['Pug', 'SCSS', 'TypeScript', 'Javascript'],
        visibility: 'pc',
    },
    {
        title: 'Thesis',
        description: 'Youtube',
        image: ThesisImg,
        link: 'https://www.youtube.com/watch?v=mCowWGRIUBI&feature=youtu.be',
        tags: ['CSS', 'Javascript', 'Bootstrap', 'Php'],
        visibility: 'pc',
    },
    {
        title: 'Bounce Blitz',
        description: 'Youtube',
        image: GhostBallImg,
        link: 'https://www.youtube.com/watch?v=1aTMdXdXyy8&ab_channel=DiegoMAtela',
        tags: ['Unity', 'C#'],
        visibility: 'pc',
    },
    {
        title: 'Precision Training',
        description: 'Youtube',
        image: ShooterWebImg,
        link: 'https://www.youtube.com/watch?v=8pDbuyo-y6w&ab_channel=DiegoMAtela',
        tags: ['Unity', 'C#'],
        visibility: 'pc',
    },
    {
        title: 'Spectral Evasion',
        description: 'Youtube',
        image: GhostGameImg,
        link: 'https://www.youtube.com/watch?v=1aTMdXdXyy8&feature=youtu.be',
        tags: ['Unity', 'C#'],
        visibility: 'pc',
    },
]

/** Mobile-only single travel card */
export const projectMobileSingle: Project = {
    title: 'Travel',
    description: 'Travel assistant Website',
    image: SanotasImg,
    link: 'https://monumental-halva-5a6f06.netlify.app/',
    tags: ['Pug', 'SCSS', 'TypeScript', 'Javascript'],
    visibility: 'sp',
}

export const projectsBelow: Project[] = [
    {
        title: 'Static Movie Website',
        description: 'Website',
        image: MovieWebImg,
        link: 'https://ayziel.github.io/Ayzieldev/Movie.html',
        tags: ['CSS', 'JS', 'HTML'],
        visibility: 'all',
    },
    {
        title: 'Tic Tac Toe',
        description: 'Functioning Tic Tac Toe',
        image: TicTacToeWebImg,
        link: 'https://ayziel.github.io/Ayzieldev/ProjectTwo.html',
        tags: ['CSS', 'JS', 'HTML'],
        visibility: 'all',
    },
    {
        title: 'Cafe Front Page',
        description: 'Hover on the View Menu :D',
        image: FoodWebImg,
        link: 'https://ayziel.github.io/Ayzieldev/ProjectThree.html',
        tags: ['CSS', 'JS', 'HTML'],
        visibility: 'all',
    },
    {
        title: 'To do List',
        description: 'Website',
        image: TodoImg,
        link: 'https://ayziel.github.io/Ayzieldev/Todo.html',
        tags: ['CSS', 'JS', 'HTML'],
        visibility: 'pc',
    },
]
