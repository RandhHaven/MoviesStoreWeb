// src/components/Icons.jsx
const Icon = ({ path = '', className = '' }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <path d={path} />
  </svg>
);

export const MailIcon = ({ className = '' }) => (
  <Icon
    className={className}
    path="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1 2.3V17h16V7.3l-8 5.3-8-5.3zM5.4 7l6.6 4.4L18.6 7H5.4z"
  />
);

export const LockIcon = ({ className = '' }) => (
  <Icon
    className={className}
    path="M12 2a5 5 0 0 1 5 5v3h1a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h1V7a5 5 0 0 1 5-5zm6 10H6v8h12v-8zm-6 2a1.5 1.5 0 0 1 .8 2.8V18h-1.6v-1.2A1.5 1.5 0 0 1 12 14zm0-10a3 3 0 0 0-3 3v3h6V7a3 3 0 0 0-3-3z"
  />
);

export const FilmIcon = ({ className = '' }) => (
  <Icon
    className={className}
    path="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm1 2v2h2V5H5zm12 0v2h2V5h-2zM5 9v2h2V9H5zm12 0v2h2V9h-2zM5 13v2h2v-2H5zm12 0v2h2v-2h-2zM5 17v2h2v-2H5zm12 0v2h2v-2h-2zM9 5v14h6V5H9z"
  />
);

export const PlayIcon = ({ className = '' }) => (
  <Icon
    className={className}
    path="M8 5v14l11-7z"
  />
);

export const PauseIcon = ({ className = '' }) => (
  <Icon
    className={className}
    path="M6 5h4v14H6zM14 5h4v14h-4z"
  />
);

export const VolumeIcon = ({ className = '' }) => (
  <Icon
    className={className}
    path="M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"
  />
);

export const MutedIcon = ({ className = '' }) => (
  <Icon
    className={className}
    path="M3 9v6h4l5 5V4L7 9H3zm18.5.9-1.4-1.4-2.1 2.1-2.1-2.1-1.4 1.4 2.1 2.1-2.1 2.1 1.4 1.4 2.1-2.1 2.1 2.1 1.4-1.4-2.1-2.1z"
  />
);

export const FullscreenIcon = ({ className = '' }) => (
  <Icon
    className={className}
    path="M5 14H3v7h7v-2H5v-5zM3 10h2V5h5V3H3v7zm16 9h-5v2h7v-7h-2v5zM14 3v2h5v5h2V3h-7z"
  />
);
