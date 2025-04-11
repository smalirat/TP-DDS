import "./Footer.css"

export function Footer({children}){
  return <footer>{children}</footer>
}

export function FooterItem({iconPath, texto, link=null}){
  return(
    <div>
      <img className="footer-img" src={iconPath}/>
      <a href={link} target="_blank">{texto}</a>
    </div>
  )
}
