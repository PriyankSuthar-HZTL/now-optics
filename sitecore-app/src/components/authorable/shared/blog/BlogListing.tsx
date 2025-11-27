/* eslint-disable no-use-before-define */
import { Field, ComponentRendering, LayoutServiceData } from '@sitecore-content-sdk/nextjs';
import BlogDetailPagesFetchQuery from './Blog.graphql';
import graphqlClientFactory from 'lib/graphql-client-factory';
import { ComponentProps } from 'lib/component-props';

/**
 * This is the CDP page view component.
 * It uses the Sitecore Cloud SDK to enable page view events on the client-side.
 * See Sitecore Cloud SDK documentation for details.
 * https://www.npmjs.com/package/@sitecore-cloudsdk/events
 */

type BlogItem = {
  id: string;
  name: string;
  title: {
    value: string;
  };
  date: {
    value: string;
  };
  content: {
    value: string;
  };
};

type BlogListingData = {
  datasource: {
    id: string;
    name: string;
    children: {
      results: BlogItem[];
    };
  };
};

export type BlogListingProps = ComponentProps & {
  title: Field<string>; // Sitecore editable text field
  content: Field<string>;
  datasource?: BlogListingData['datasource'];
};

export const Default: React.FC<BlogListingProps> = (props) => {
  const { title, datasource } = props;

  console.log('log props', props);

  if (!datasource || !datasource.children || datasource.children.results.length === 0) {
    return (
      <>
        <h1>{title?.value || 'Blog Listing'}</h1>
        <div>No blogs available.</div>
      </>
    );
  }

  return (
    <>
      <h1>{title?.value || datasource.name || 'Blog Listing'}</h1>
      <ul>
        {datasource.children.results.map((blog) => (
          <li key={blog.id}>
            <h2>{blog.title?.value || blog.name}</h2>
            {blog.date?.value && (
              <p>
                <strong>Date:</strong> {blog.date.value}
              </p>
            )}
            {blog.content?.value && (
              <div dangerouslySetInnerHTML={{ __html: blog.content.value }} />
            )}
          </li>
        ))}
      </ul>
    </>
  );
};

export const getComponentServerProps = async (
  rendering: ComponentRendering,
  layoutData: LayoutServiceData
) => {
  console.log('log rendering', rendering);
  console.log('log layoutData', layoutData);
  const graphqlClient = graphqlClientFactory({});

  const language = layoutData?.sitecore?.context?.language || 'en';
  const datasource = rendering.dataSource || '{4CD1B057-06D9-4C81-A809-9D4A5E592D34}';

  if (!datasource) {
    return {};
  }

  const result = await graphqlClient.request<BlogListingData>(BlogDetailPagesFetchQuery, {
    datasource,
    language,
  });

  console.log('log result', result);

  return result;
};
