import { PageHeader } from "@/components/PageHeader";
import { NextLink } from "@/components/NextLink";
import { ProgressCheck } from "@/components/ProgressCheck";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const TERMS: { term: string; reading?: string; body: string }[] = [
  {
    term: "--remote",
    body: "wranglerのd1コマンドに付けるフラグ。Cloudflare上の本物（本番）のD1データベースに対して操作を行う。--localと取り違えないよう注意。",
  },
  {
    term: "wrangler login",
    body: "ローカルのwranglerコマンドが、自分のCloudflareアカウントを操作できるように認証する手順。ブラウザでログインして許可する。ログインできているかはwrangler whoamiで確認できる。",
  },
  {
    term: "wrangler d1 create",
    body: "Cloudflare上にD1データベースを新規作成するコマンド。実行するとdatabase_idが発行されるので、wrangler.jsoncのdatabase_id（第3回では仮の値）を本物に差し替えて使う。ログインが必要。",
  },
  {
    term: "wrangler deploy",
    body: "backendのコードをCloudflare Workersにアップロードし、インターネット上に公開するコマンド。bun run deployのscript経由で実行することが多い。",
  },
  {
    term: "Cloudflare Workers",
    body: "Cloudflareのネットワーク上でサーバーサイドのプログラム（今回のbackend）を実行するサービス。教材サイトなどの静的なフロントエンドを配信するCloudflare Pagesとは役割が異なる。",
  },
  {
    term: "workers.dev",
    body: "Cloudflare Workersにデプロイすると発行される、標準のドメイン。https://backend.あなたのサブドメイン.workers.dev のような形になる。",
  },
  {
    term: "compatibility_date",
    body: "wrangler.jsoncに設定する、Workersのランタイム挙動の基準日。その日付時点の挙動で動き続けるので、古い日付のままでも問題はない。未来の日付や、インストール済みのwranglerが対応しているより新しい日付にすると、警告やデプロイ時のエラーになる。",
  },
  {
    term: "wrangler tail",
    body: "デプロイ済みのWorkerに届いたリクエストのログを、リアルタイムで確認できるコマンド。本番のトラブルシューティングに使う。",
  },
  {
    term: "本番のCORS設定",
    body: "cors()のoriginで、本番でアクセスを許可するオリジンを指定する設定。フロントも公開する場合は、開発用のhttp://localhost:5173に加えて公開先のURL（例：〜.pages.dev）を配列で並べて許可する。変更したら再デプロイが必要。",
  },
];

export function Glossary4() {
  return (
    <div>
      <Badge variant="secondary" className="mb-4">
        サブクエスト
      </Badge>
      <PageHeader
        title="用語集（第4回）"
        goal="第4回で出てきた用語を振り返って復習しよう"
      />
      <Accordion type="multiple" className="w-full">
        {TERMS.map((t) => (
          <AccordionItem key={t.term} value={t.term}>
            <AccordionTrigger>
              <span>
                {t.term}
                {t.reading && (
                  <span className="ml-2 text-xs font-normal text-muted-foreground">
                    （{t.reading}）
                  </span>
                )}
              </span>
            </AccordionTrigger>
            <AccordionContent className="leading-relaxed">{t.body}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <ProgressCheck id="extra-glossary-4" label="第4回の用語集にひととおり目を通した" />
      <NextLink current="/extra/glossary-4" />
    </div>
  );
}
