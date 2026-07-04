import React from "react"
export default function Badge({color,shape}){
    const className = `badge ${color} ${shape}`
    return (
    <span className={className}>
        Badge
    </span>)
}