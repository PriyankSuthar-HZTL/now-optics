const BlogDetailPagesFetchQuery = `
  query BlogDetailPagesFetchQuery($datasource: String!, $language: String!) {
    datasource: item(path: $datasource, language: $language) {
      id
      name
      children {
        results {
          id
          name
          title: field(name: "Title") {
            value
          }
          date: field(name: "Date") {
            value
          }
          content: field(name: "Content") {
            value
          }
        }
      }
    }
  }
`;

export default BlogDetailPagesFetchQuery;
