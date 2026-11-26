export default function FeatureConnector({ children }) {
  return (
    <div class="feature-connector" aria-hidden="true">
      <span>{children}</span>
    </div>
  );
}
