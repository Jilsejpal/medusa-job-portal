import { ProfileType } from '@/lib/type'
import { TrainerInfo } from '@/payload-types'
import React from 'react'
import {
  Clock,
  Target,
  Laptop,
  Languages,
  Timer,
  Paintbrush,
  MonitorCheck,
  MessageCircle,
  IndianRupee,
  Users,
  LibraryBig,
  Handshake,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'

type Props = {
  profile: ProfileType
}

const TrainingOverview = ({ profile }: Props) => {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-4">
        <h2 className="text-heading4 font-semibold text-foreground">Training Overview</h2>
        <p className="text-gray2 text-xl">
          Experienced trainers delivering impactful, learner-focused sessions with a commitment to
          skill development, practical insights, and professional growth across various domains and
          industries.
        </p>
      </div>
      <div className="p-6 rounded-2xl bg-gray3 hover:shadow-lg transition-all duration-300 group">
        <div className="flex flex-col gap-4 divide-y divide-gray2/15">
          <div className="flex flex-col gap-4">
            {(profile && (profile.trainerInfo as TrainerInfo))?.trainingTitle && (
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Training Name: {(profile.trainerInfo as TrainerInfo)?.trainingTitle}
              </h3>
            )}
            {(profile && (profile.trainerInfo as TrainerInfo))?.trainingObjectives && (
              <p className="text-black leading-relaxed font-semibold">
                Objectives:{' '}
                <span className="text-gray2 font-medium">
                  {(profile.trainerInfo as TrainerInfo)?.trainingObjectives}
                </span>
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
            <div className="space-y-4">
              {profile && (profile.trainerInfo as TrainerInfo)?.targetAudience && (
                <div className="flex items-center gap-3">
                  <Target className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-medium text-gray-900">Target Audience</p>
                    <p className="text-sm text-gray-600">
                      {(profile.trainerInfo as TrainerInfo)?.targetAudience}
                    </p>
                  </div>
                </div>
              )}

              {profile && (profile.trainerInfo as TrainerInfo)?.trainerMaterialsProvided && (
                <div className="flex items-center gap-3">
                  <LibraryBig className="w-5 h-5 text-orange-600" />{' '}
                  <div>
                    <p className="font-medium text-gray-900">Materials Provided</p>
                    <p className="text-sm text-gray-600">
                      {(profile.trainerInfo as TrainerInfo)?.trainerMaterialsProvided}
                    </p>
                  </div>
                </div>
              )}

              {profile && (profile.trainerInfo as TrainerInfo)?.trainingMode && (
                <div className="flex items-center gap-3">
                  <Laptop className="w-5 h-5 text-purple-600" />
                  <div>
                    <p className="font-medium text-gray-900">Mode</p>
                    <p className="text-sm text-gray-600">
                      {(profile.trainerInfo as TrainerInfo)?.trainingMode}
                    </p>
                  </div>
                </div>
              )}

              {profile && (profile.trainerInfo as TrainerInfo)?.preferredTrainingTools && (
                <div className="flex items-center gap-3">
                  <Paintbrush className="w-5 h-5 text-purple-600" />
                  <div>
                    <p className="font-medium text-gray-900">Preferred Training Tools</p>
                    <p className="text-sm text-gray-600">
                      {(profile.trainerInfo as TrainerInfo)?.preferredTrainingTools}
                    </p>
                  </div>
                </div>
              )}

              {profile && (profile.trainerInfo as TrainerInfo)?.requiredTrainingSetup && (
                <div className="flex items-center gap-3">
                  <MonitorCheck className="w-5 h-5 text-purple-600" />
                  <div>
                    <p className="font-medium text-gray-900">Required Training Setup</p>
                    <p className="text-sm text-gray-600">
                      {(profile.trainerInfo as TrainerInfo)?.requiredTrainingSetup}
                    </p>
                  </div>
                </div>
              )}

              {profile && (profile.trainerInfo as TrainerInfo)?.rate && (
                <div className="flex items-center gap-3">
                  <IndianRupee className="w-5 h-5 text-purple-600" />
                  <div>
                    <p className="font-medium text-gray-900">Rate</p>
                    <p className="text-sm text-gray-600">
                      {(profile.trainerInfo as TrainerInfo)?.rate}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-4">
              {profile && (profile.trainerInfo as TrainerInfo)?.trainingDuration && (
                <div className="flex items-center gap-3">
                  <Timer className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-medium text-gray-900">Duration</p>
                    <p className="text-sm text-gray-600">
                      {(profile.trainerInfo as TrainerInfo)?.trainingDuration}
                    </p>
                  </div>
                </div>
              )}

              {profile && (profile.trainerInfo as TrainerInfo)?.materialProvidedBy && (
                <div className="flex items-center gap-3">
                  <Handshake className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-medium text-gray-900">Material Provided By</p>
                    <p className="text-sm text-gray-600">
                      {(profile.trainerInfo as TrainerInfo)?.materialProvidedBy}
                    </p>
                  </div>
                </div>
              )}

              {profile && (profile.trainerInfo as TrainerInfo)?.trainingLanguages && (
                <div className="flex items-center gap-3">
                  <Languages className="w-5 h-5 text-red-600" />
                  <div>
                    <p className="font-medium text-gray-900">Languages</p>
                    <div className="flex gap-2 mt-1">
                      {(profile.trainerInfo as TrainerInfo)?.trainingLanguages?.map(
                        (lang, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {lang.value}
                          </Badge>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              )}

              {profile && (profile.trainerInfo as TrainerInfo)?.availability && (
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-indigo-600" />
                  <div>
                    <p className="font-medium text-gray-900">Availability</p>
                    <p className="text-sm text-gray-600">
                      {(profile.trainerInfo as TrainerInfo)?.availability}
                    </p>
                  </div>
                </div>
              )}

              {profile && (profile.trainerInfo as TrainerInfo)?.feedbackProvided && (
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-purple-600" />
                  <div>
                    <p className="font-medium text-gray-900">Feedback Given</p>
                    <p className="text-sm text-gray-600">
                      {(profile.trainerInfo as TrainerInfo)?.feedbackProvided === true
                        ? 'Yes'
                        : 'No'}
                    </p>
                  </div>
                </div>
              )}

              {profile && (profile.trainerInfo as TrainerInfo)?.maxGroupSize && (
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-purple-600" />
                  <div>
                    <p className="font-medium text-gray-900">Maximum Candidate Handeled</p>
                    <p className="text-sm text-gray-600">
                      {(profile.trainerInfo as TrainerInfo)?.maxGroupSize}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TrainingOverview
