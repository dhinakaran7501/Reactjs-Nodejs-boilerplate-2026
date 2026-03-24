import '../../styles/loader.css';

type LoaderProps = {
  isVisible?: boolean;
};

export default function Loader({ isVisible = false }: LoaderProps) {
  return (
    isVisible && (
      <div className="loaderParent">
        <div className="loader">
          <div className="dot dot-1"></div>
          <div className="dot dot-2"></div>
          <div className="dot dot-3"></div>
          <div className="dot dot-4"></div>
          <div className="dot dot-5"></div>
        </div>
      </div>
    )
  );
}
