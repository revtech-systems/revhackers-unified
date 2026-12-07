import { Link } from 'react-router-dom';
import { authors } from '@/data/authors';
import { formatDateShort } from '@/lib/blog';
import type { PostMeta } from '@/lib/blog/parse';
import { cn } from '@/lib/utils';

interface PostListItemProps {
  post: PostMeta;
  featured?: boolean;
}

const PostListItem = ({ post, featured = false }: PostListItemProps) => {
  const author = authors[post.author];

  return (
    <article className={cn('group relative flex h-full flex-col rounded-3xl border border-black/10 bg-white p-6 transition-colors hover:border-black/30 md:p-7', featured && 'md:col-span-2 lg:col-span-3 md:p-10')}>
      <p className="text-sm font-medium text-[#00995a]">{post.category}</p>
      <h2 className={cn('mt-3 font-bold tracking-tight text-black', featured ? 'text-[28px] leading-tight md:text-[40px]' : 'text-[21px] leading-snug')}>
        <Link to={'/blog/' + post.slug} className="after:absolute after:inset-0">
          {post.title}
        </Link>
      </h2>
      <p className={cn('mt-3 text-ink-600', featured ? 'max-w-[760px] text-lg' : 'line-clamp-3 text-base')}>{post.description}</p>
      <p className="mt-auto pt-6 text-sm text-ink-500">
        {formatDateShort(post.date)} · {author?.name} · {post.readingMinutes} min de leitura
      </p>
    </article>
  );
};

export default PostListItem;
