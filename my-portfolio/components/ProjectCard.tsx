import React from "react";

interface ProjectCardProps {
  title: string;
  description: string;
  image?: string;
}

export default function ProjectCard({ title, description, image }: ProjectCardProps) {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      {image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt={title} className="w-full h-40 object-cover rounded mb-3" />
      )}
      <h3 className="text-xl font-semibold mb-1">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}
