import React from "react"
export default function Badge({color,shape,children}){
    const className = `badge ${color} ${shape}`
    return (
    <span className={className}>
        {children}
    </span>)
}