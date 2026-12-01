import Markdown from "react-markdown";

export default async function PostWithMarkdown({ text }) {
  const markdownText = `## ${text}`;

  return (
    <div className="box-3">
      <Markdown>{markdownText}</Markdown>
    </div>
  );
}

{
  /**
   * this huge react-markdown library
   * will not be rendered in the client
   * all of this markdown processing will happen in the server
   * not happens in Raw React
   * on sservers processing is not a factor !
   *
   * in raw react - the huge library would have been downloaded !
   * button was rendered in browser somewhere !
   *
   */
}
