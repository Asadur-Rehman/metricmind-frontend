'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function EmptyState({
  title,
  description,
  primaryActionLabel,
  primaryActionHref,
  secondaryActionLabel,
  secondaryActionHref,
}: {
  title: string;
  description?: string;
  primaryActionLabel?: string;
  primaryActionHref?: string;
  secondaryActionLabel?: string;
  secondaryActionHref?: string;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      {(primaryActionLabel && primaryActionHref) || (secondaryActionLabel && secondaryActionHref) ? (
        <CardContent className="flex flex-col gap-2 sm:flex-row">
          {primaryActionLabel && primaryActionHref ? (
            <Button asChild className="sm:flex-1">
              <Link href={primaryActionHref}>{primaryActionLabel}</Link>
            </Button>
          ) : null}
          {secondaryActionLabel && secondaryActionHref ? (
            <Button asChild variant="outline" className="sm:flex-1">
              <Link href={secondaryActionHref}>{secondaryActionLabel}</Link>
            </Button>
          ) : null}
        </CardContent>
      ) : null}
    </Card>
  );
}

