interface Props {
  children: React.ReactNode;
}

const PageTitle = ({ children }: Props) => (
  <h4 className="mb1 mt3">{children}</h4>
);

export default PageTitle;
