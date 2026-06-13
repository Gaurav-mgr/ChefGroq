import Logo from "/src/assets/ChefGroq/logo.png"

export default function Header(){
  return (
    <header>
      <img src={Logo} alt="Chef Logo" />
      <p>Chef Groq</p>
    </header>
  )
}
