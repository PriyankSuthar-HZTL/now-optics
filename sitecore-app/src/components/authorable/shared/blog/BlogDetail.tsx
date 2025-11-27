/* eslint-disable no-use-before-define */
import { Field } from '@sitecore-content-sdk/nextjs';

/**
 * This is the CDP page view component.
 * It uses the Sitecore Cloud SDK to enable page view events on the client-side.
 * See Sitecore Cloud SDK documentation for details.
 * https://www.npmjs.com/package/@sitecore-cloudsdk/events
 */

export type BlogDetailProps = {
  title: Field<string>; // Sitecore editable text field
  content: Field<string>;
  date: Field<Date>;
};

export const Default: React.FC<BlogDetailProps> = (props) => {
  console.log(props);
  return (
    <>
      <h1>Blog Detail</h1>
    </>
  );
};
