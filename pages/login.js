export default function  login(){
    return `<form action="/submit" method="post">
        <input type="text" placeholder="Enter your name" name='name' />
        <br />
        <br />
        <input type="text" placeholder="Enter your email" name='email' />
        <br />
        <br />
        <button>Submit</button>
        <a href='/login'> Go to Home</a>
    </form>`
}