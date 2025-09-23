import React, { useCallback, useState } from 'react'
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog'
import CompanyDetail from '@/containers/CompanyDetail'
// import { CustomButton } from '../CustomButton'
import { useToast } from '@/hooks/use-toast'
import { buildProfileLike } from '@/lib/data/preview'
import { User } from '@/payload-types'
import { UseFormReturn } from 'react-hook-form'
import { ImageMedia } from '../Media/ImageMedia'
import { CustomButton } from '../CustomButton'
import Spinner from '../Spinner'

type Props = {
  type:
    | 'company'
    | 'consultant-freelancer'
    | 'trainer'
    | 'contractor'
    | 'jobSeeker'
    | 'job'
    | 'inquiry'
    | 'campus-placement'
  formMethods: UseFormReturn<Record<string, any>, any, undefined>
  user: User
}

const PreviewButton = ({ type, formMethods, user }: Props) => {
  const { toast } = useToast()
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [previewProfile, setPreviewProfile] = useState<any | null>(null)
  const openPreview = useCallback(async () => {
    try {
      setIsLoading(true)
      const values = formMethods?.getValues()
      console.log('====================================')
      console.log('values', values)
      console.log('====================================')
      const profileLike = await buildProfileLike(values, user?.email)
      console.log('====================================')
      console.log('profileLike', profileLike)
      console.log('====================================')
      setPreviewProfile(profileLike)
      setIsPreviewOpen(true)
      setIsLoading(false)
    } catch (error: any) {
      setIsLoading(false)
      toast({
        title: 'Preview Error',
        description: 'Could not build preview.',
        variant: 'destructive',
      })
    }
  }, [formMethods, toast, user])

  return (
    <div>
      {(type === 'company' ||
        type === 'consultant-freelancer' ||
        type === 'trainer' ||
        type === 'contractor' ||
        type === 'jobSeeker' ||
        type === 'campus-placement') && (
        <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
          <DialogTrigger asChild>
            <CustomButton
              type="button"
              variant="secondary"
              className="bg-white text-black border border-gray2 w-full"
              onClick={(e) => {
                e.preventDefault()
                openPreview()
              }}
            >
              {isLoading ? <Spinner /> : 'Preview'}
            </CustomButton>
          </DialogTrigger>
          <DialogContent className="max-w-7xl w-[100dvw] max-h-[100dvh] sm:w-[90dvw] sm:max-h-[90dvh] sm:!rounded-3xl overflow-hidden px-0">
            <DialogHeader>
              <DialogTitle className="!text-heading5 px-4">Profile Preview</DialogTitle>
            </DialogHeader>
            {previewProfile ? (
              <div className="overflow-y-scroll !w-full max-h-[87dvh] sm:max-h-[80dvh] flex flex-col gap-8 no-scrollbar">
                <div className="lg:px-0 px-4">
                  <ImageMedia
                    resource={previewProfile}
                    imgClassName="h-[250px] md:h-[400px] rounded-3xl lg:rounded-none"
                  />
                  {/* <Thumbnail
                    thumbnail={
                      (previewProfile as any)?.coverImage?.url || '/images/company1BannerImage.png'
                    }
                    size="banner"
                    title={previewProfile?.fullName || 'Profile Cover Image'}
                    className="h-[250px] md:h-[400px] rounded-3xl lg:rounded-none"
                  /> */}
                </div>
                <CompanyDetail profile={previewProfile} relatedJobs={[]} className="sm:px-8 px-2" />
              </div>
            ) : (
              <p>Building preview…</p>
            )}
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}

export default PreviewButton
